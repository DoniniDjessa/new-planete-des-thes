import { ShopHeader } from "@/components/shop-header"
import { ProductCarousel } from "@/components/product-carousel"
import { ShopProductGrid } from "@/components/shop-product-grid"
import { MobileBottomBar } from "@/components/mobile-bottom-bar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Boutique | Institut Bio Medical",
  description: "Découvrez nos formulations de phytothérapie certifiées par des herboristes et validées en laboratoire. Stress, sommeil, immunité, digestion et plus.",
}

export default function BoutiquePage() {
  return (
    <main className="min-h-screen bg-background">
      <ShopHeader />
      
      {/* Spacer for fixed header */}
      <div className="h-16 md:h-20" />

      {/* Featured Products Carousel */}
      <ProductCarousel />

      {/* Products Grid with Filters */}
      <ShopProductGrid />

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Bar */}
      <MobileBottomBar />

      {/* Bottom padding for mobile nav */}
      <div className="h-20 md:hidden" />
    </main>
  )
}
