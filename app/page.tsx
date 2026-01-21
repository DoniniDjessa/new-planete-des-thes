import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { SmartTracker } from "@/components/smart-tracker";
import { ProductsGrid } from "@/components/products-grid";
import { MessagePlatform } from "@/components/message-platform";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <SmartTracker />
      <ProductsGrid />
      <MessagePlatform />
      <Footer />
    </main>
  );
}
