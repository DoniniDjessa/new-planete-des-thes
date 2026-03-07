import { BoutiqueClient } from "@/components/boutique-client";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getSiteConfig } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Boutique | ITNA – Soins Naturels Africains",
  description: "Explorez notre gamme complète de produits et kits naturels africains.",
};

export default async function BoutiquePage() {
  const config = await getSiteConfig();

  return (
    <main className="min-h-screen">
      <Header config={config} />
      <div className="pt-16">
        <BoutiqueClient />
      </div>
      <Footer config={config} />
    </main>
  );
}
