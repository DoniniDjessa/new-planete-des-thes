import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { SmartTracker } from "@/components/smart-tracker";
import { ProductsGrid } from "@/components/products-grid";
import { MessagePlatform } from "@/components/message-platform";
import { Footer } from "@/components/footer";
import { getSiteConfig } from "@/lib/site-config";
import { getProducts } from "@/lib/get-products";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [config, products] = await Promise.all([
    getSiteConfig(),
    getProducts(),
  ]);

  return (
    <main className="min-h-screen">
      <Header config={config} />
      <HeroSection config={config} />
      <ProductsGrid config={config} products={products} />
      <SmartTracker config={config} />
      <MessagePlatform config={config} />
      <Footer config={config} />
    </main>
  );
}
