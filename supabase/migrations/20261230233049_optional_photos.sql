-- A piece without a photo shows a placeholder tile, so image_url may be empty.
alter table public.products alter column image_url set default '';
comment on column public.products.image_url is 'Photo URL, 4:5. Leave empty to show a placeholder.';
