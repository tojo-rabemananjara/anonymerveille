import type { Metadata } from "next";
import { CatalogueProvider } from "@/components/catalogue-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { fetchCatalogue } from "@/lib/catalogue";
import { SHOP_NAME } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${SHOP_NAME} jewelry`, template: `%s | ${SHOP_NAME}` },
  description: "Rings, earrings, necklaces and bracelets for every day.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col font-sans">
        <CatalogueProvider initial={await fetchCatalogue()}>
          <Header />
          <main>{children}</main>
          <Footer />
        </CatalogueProvider>
      </body>
    </html>
  );
}
