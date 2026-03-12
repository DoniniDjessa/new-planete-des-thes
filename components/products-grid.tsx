"use client";

import { useRef, useEffect } from "react";
import { Star, ShoppingCart, ArrowRight, CheckCircle2, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";
import { toast } from "sonner";
import { imgSrc } from "@/lib/utils";
import type { Product } from "@/lib/products-data";
import type { SiteConfig } from "@/lib/site-config";
import type { ProductsData } from "@/lib/get-products";

/* ─────────────────────── SHARED PRODUCT CARD ─────────────────────── */
function ProductCard({ product }: { product: Product }) {
  // Use DB image if non-empty, otherwise fall back to the local /produits/ path
  const resolvedImage = imgSrc(product.image, `/produits/${product.name.toLowerCase().replace(/\s+/g, '-')}.webp`);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: resolvedImage,
      quantity: 1,
    });
    toast.success("Produit ajouté au panier !");
  };

  return (
    <Link href={`/boutique/${product.id}`} className="group block h-full">
      <div className="overflow-hidden rounded-2xl bg-card shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 h-full flex flex-col">
        <div className="relative aspect-square overflow-hidden bg-secondary/50 flex-shrink-0">
          <img
            src={resolvedImage}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/400x400?text=ITNA"; }}
          />
          <Badge className="absolute left-3 top-3 text-[10px] px-2 py-0.5 border-0 bg-primary/80 text-primary-foreground backdrop-blur-sm">
            {product.category}
          </Badge>
        </div>

        <div className="p-3 flex flex-col flex-1">
          <h3 className="font-serif text-sm font-bold text-foreground leading-tight line-clamp-2">
            {product.name}
          </h3>
          <div className="mt-1.5 flex items-center gap-1">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "fill-muted text-muted"}`} />
              ))}
            </div>
            <span className="text-[10px] text-foreground/50">({product.reviews})</span>
          </div>
          <div className="mt-auto pt-2 flex items-center justify-between gap-1.5">
            <div>
              <span className="text-sm font-bold text-primary block">
                {product.price.toLocaleString("fr-FR")} Fcfa
              </span>
              {product.oldPrice && (
                <span className="text-xs text-foreground/40 line-through">
                  {product.oldPrice.toLocaleString("fr-FR")}
                </span>
              )}
            </div>
            <Button
              size="icon"
              className="h-8 w-8 flex-shrink-0 rounded-full bg-primary text-primary-foreground shadow-sm hover:scale-105"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ─────────────────────── KIT CARD ─────────────────────── */
function KitCard({ product }: { product: Product }) {
  const resolvedImage = imgSrc(product.image, `/produits/${product.name.toLowerCase().replace(/\s+/g, '-')}.webp`);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: resolvedImage,
      quantity: 1,
    });
    toast.success("Kit ajouté au panier !");
  };

  return (
    <Link href={`/boutique/${product.id}`} className="group block h-full">
      <div className="overflow-hidden rounded-2xl bg-[#FFF8F0] dark:bg-card border border-[#FF8C00]/15 shadow-[0_4px_20px_rgba(255,140,0,0.08)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(255,140,0,0.15)] hover:-translate-y-1 h-full flex flex-col">
        <div className="relative aspect-square overflow-hidden bg-[#FFF0E0]/60 dark:bg-[#FF8C00]/10 flex-shrink-0">
          <img
            src={resolvedImage}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/400x400?text=Kit"; }}
          />
          {product.oldPrice && (
            <span className="absolute left-3 top-3 rounded-full bg-[#FF8C00] text-white text-[10px] font-bold px-2.5 py-1">
              -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
            </span>
          )}
          <Badge className="absolute right-3 top-3 border-0 bg-card/90 text-[#FF8C00] text-[10px] px-2 py-0.5 backdrop-blur-sm flex items-center gap-1">
            <Package className="h-2.5 w-2.5" /> Kit
          </Badge>
        </div>

        <div className="p-3 flex flex-col flex-1">
          <h3 className="font-serif text-sm font-bold text-foreground leading-tight line-clamp-2">
            {product.name}
          </h3>
          <p className="mt-1 text-[11px] text-foreground/55 leading-snug line-clamp-2">
            {product.description}
          </p>
          <ul className="mt-2 space-y-1">
            {product.symptoms.slice(0, 4).map((s) => (
              <li key={s} className="flex items-start gap-1.5">
                <CheckCircle2 className="h-3 w-3 text-[#FF8C00] mt-0.5 flex-shrink-0" />
                <span className="text-[10px] text-foreground/65 leading-tight">{s}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center gap-1">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-2.5 w-2.5 ${i < Math.floor(product.rating) ? "fill-[#FF8C00] text-[#FF8C00]" : "fill-muted text-muted"}`} />
              ))}
            </div>
            <span className="text-[10px] text-foreground/50">({product.reviews})</span>
          </div>
          <div className="mt-auto pt-3 flex items-center justify-between gap-1">
            <div>
              <p className="text-sm font-bold text-primary leading-none">
                {product.price.toLocaleString("fr-FR")} Fcfa
              </p>
              {product.oldPrice && (
                <p className="text-[10px] text-foreground/40 line-through">
                  {product.oldPrice.toLocaleString("fr-FR")}
                </p>
              )}
            </div>
            <Button
              size="icon"
              className="h-8 w-8 flex-shrink-0 rounded-full bg-[#FF8C00] text-primary-foreground shadow-sm hover:scale-105"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ─────────────────────── CAROUSEL ─────────────────────── */
function BestProductsCarousel({ products }: { products: Product[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const interval = setInterval(() => {
      if (isPausedRef.current) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 4) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 220, behavior: "smooth" });
      }
    }, 2800);
    const pause = () => { isPausedRef.current = true; };
    const resume = () => { setTimeout(() => { isPausedRef.current = false; }, 2000); };
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resume, { passive: true });
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    return () => {
      clearInterval(interval);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
    };
  }, []);

  return (
    <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 sm:gap-5">
      {products.map((product) => (
        <div key={product.id} className="shrink-0 snap-start w-[43vw] sm:w-64 lg:w-72">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────── SECTION HEADER ─────────────────────── */
interface SectionHeaderProps {
  title: string;
  subtitle: string;
  accent: string;
  labelColor: string;
  href: string;
  icon: React.ReactNode;
}

function SectionHeader({ title, subtitle, accent, labelColor, href, icon }: SectionHeaderProps) {
  return (
    <div className={`-mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-5 mb-6 rounded-2xl ${accent}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={`flex-shrink-0 mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl ${labelColor}`}>
            {icon}
          </div>
          <div>
            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-extrabold text-foreground">
              {title}
            </h2>
            <p className="text-xs text-foreground/55 mt-0.5">{subtitle}</p>
          </div>
        </div>
        <Link href={href} className="flex-shrink-0 mt-1">
          <Button variant="ghost" size="sm" className="text-xs text-foreground/55 hover:text-primary gap-1 px-2 h-7">
            Voir tout <ArrowRight className="h-3 w-3" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

/* ─────────────────────── MAIN EXPORT ─────────────────────── */
interface ProductsGridProps {
  config: SiteConfig;
  products: ProductsData;
}

export function ProductsGrid({ config, products }: ProductsGridProps) {
  return (
    <section id="boutique" className="py-10 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">

        {/* ══ Section 1: Meilleurs produits (carousel) ══ */}
        {products.best.length > 0 && (
          <div>
            <SectionHeader
              title={config.products_title_best}
              subtitle={config.products_subtitle_best}
              accent="bg-primary/5"
              labelColor="bg-primary text-primary-foreground"
              href="/boutique"
              icon={<Star className="h-4 w-4 fill-current" />}
            />
            <BestProductsCarousel products={products.best} />
          </div>
        )}

        {/* ══ Section 2: Tous les produits ══ */}
        {products.all.length > 0 && (
          <div>
            <SectionHeader
              title={config.products_title_all}
              subtitle={config.products_subtitle_all}
              accent="bg-secondary/50"
              labelColor="bg-accent/20 text-accent"
              href="/boutique"
              icon={
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
              }
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
              {products.all.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* ══ Section 3: Kits ══ */}
        {products.kits.length > 0 && (
          <div>
            <SectionHeader
              title={config.products_title_kits}
              subtitle={config.products_subtitle_kits}
              accent="bg-[#FFF5EA] dark:bg-[#FF8C00]/10"
              labelColor="bg-[#FF8C00] text-white"
              href="/boutique"
              icon={<Package className="h-4 w-4" />}
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
              {products.kits.map((product) => (
                <KitCard key={product.id} product={product} />
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link href="/boutique">
                <Button variant="outline" size="lg"
                  className="group rounded-full border-primary/20 px-8 text-primary hover:bg-secondary bg-transparent">
                  {config.products_cta_all}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
