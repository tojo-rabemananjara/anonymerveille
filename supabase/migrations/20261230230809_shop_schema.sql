-- Catalogue: anyone may read active pieces, nobody may write from the browser.
create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  type text not null check (type in ('rings', 'earrings', 'necklaces', 'bracelets')),
  description text not null default '',
  material text not null default '',
  dimensions text not null default '',
  image_url text not null,
  image_alt text not null default '',
  is_sample boolean not null default false,
  active boolean not null default false,
  sort integer not null default 0,
  created_at timestamptz not null default now()
);
comment on column public.products.is_sample is 'Placeholder piece. Checkout refuses it once Stripe is in live mode.';

create table public.variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  label text not null,
  price_cents integer not null check (price_cents >= 50),
  stock integer not null default 0 check (stock >= 0),
  sort integer not null default 0,
  unique (product_id, label)
);

-- Orders: only the Worker, using the secret key, can touch these.
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text not null unique,
  status text not null default 'paid' check (status in ('paid', 'shipped', 'refunded')),
  email text,
  customer_name text,
  shipping_address jsonb,
  shipping_cents integer not null default 0,
  total_cents integer not null,
  currency text not null,
  livemode boolean not null,
  needs_attention boolean not null default false,
  created_at timestamptz not null default now()
);
comment on column public.orders.needs_attention is 'A piece sold out between checkout and payment. Contact the customer.';

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  variant_id uuid references public.variants (id) on delete set null,
  name text not null,
  unit_cents integer not null,
  quantity integer not null check (quantity > 0)
);
create index order_items_order_id_idx on public.order_items (order_id);
create index order_items_variant_id_idx on public.order_items (variant_id);

alter table public.products enable row level security;
alter table public.variants enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Active products are public" on public.products
  for select to anon, authenticated using (active);
create policy "Variants of active products are public" on public.variants
  for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id and p.active));

revoke all on public.products, public.variants, public.orders, public.order_items from anon, authenticated;
grant select on public.products, public.variants to anon, authenticated;
grant all on public.products, public.variants, public.orders, public.order_items to service_role;

-- Saves a paid order and takes its pieces out of stock, all or nothing.
-- Stripe can deliver the same event twice: the second call changes nothing.
create function public.record_order(p_order jsonb, p_items jsonb)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_order_id uuid;
  v_item jsonb;
  v_short boolean := false;
begin
  insert into public.orders (
    stripe_session_id, email, customer_name, shipping_address,
    shipping_cents, total_cents, currency, livemode
  ) values (
    p_order->>'stripe_session_id', p_order->>'email', p_order->>'customer_name',
    p_order->'shipping_address', coalesce((p_order->>'shipping_cents')::integer, 0),
    (p_order->>'total_cents')::integer, p_order->>'currency', (p_order->>'livemode')::boolean
  )
  on conflict (stripe_session_id) do nothing
  returning id into v_order_id;

  if v_order_id is null then
    return (select id from public.orders where stripe_session_id = p_order->>'stripe_session_id');
  end if;

  -- Ordered by variant so two simultaneous orders lock rows in the same sequence.
  for v_item in
    select value from jsonb_array_elements(p_items) order by value->>'variant_id'
  loop
    insert into public.order_items (order_id, variant_id, name, unit_cents, quantity)
    values (
      v_order_id,
      (select id from public.variants where id = (v_item->>'variant_id')::uuid),
      v_item->>'name', (v_item->>'unit_cents')::integer, (v_item->>'quantity')::integer
    );

    update public.variants set stock = stock - (v_item->>'quantity')::integer
    where id = (v_item->>'variant_id')::uuid and stock >= (v_item->>'quantity')::integer;

    if not found then
      v_short := true;
      update public.variants set stock = 0 where id = (v_item->>'variant_id')::uuid;
    end if;
  end loop;

  if v_short then
    update public.orders set needs_attention = true where id = v_order_id;
  end if;
  return v_order_id;
end;
$$;
revoke execute on function public.record_order(jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.record_order(jsonb, jsonb) to service_role;

-- Public bucket for product photos uploaded from the Supabase dashboard.
insert into storage.buckets (id, name, public) values ('pieces', 'pieces', true);
