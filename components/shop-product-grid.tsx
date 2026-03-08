"use client";

import { useState } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/lib/cart-store";
import { toast } from "sonner";

const categories = [
  "Tous",
  "Stress",
  "Sommeil",
  "Immunité",
  "Digestion",
  "Énergie",
  "Détox",
];

const products = [
  {
    id: 1,
    name: "Complexe Adaptogène",
    category: "Stress",
    price: 45.0,
    oldPrice: 55.0,
    rating: 4.9,
    reviews: 128,
    image:
      "/produits/colon-propre.webp",
    naturalPercent: 98,
    benefitType: "Calme",
    benefitValue: 85,
  },
  {
    id: 2,
    name: "Immuno Shield+",
    category: "Immunité",
    price: 39.0,
    oldPrice: null,
    rating: 4.8,
    reviews: 94,
    image:
      "/produits/corps-pure.webp",
    naturalPercent: 100,
    benefitType: "Défense",
    benefitValue: 92,
  },
  {
    id: 3,
    name: "Nuit Sereine",
    category: "Sommeil",
    price: 42.0,
    oldPrice: 52.0,
    rating: 5.0,
    reviews: 156,
    image:
      "/produits/digest-health.webp",
    naturalPercent: 95,
    benefitType: "Repos",
    benefitValue: 90,
  },
  {
    id: 4,
    name: "Flora Balance",
    category: "Digestion",
    price: 38.0,
    oldPrice: null,
    rating: 4.7,
    reviews: 82,
    image:
      "/produits/pylor-health.webp",
    naturalPercent: 100,
    benefitType: "Équilibre",
    benefitValue: 88,
  },
  {
    id: 5,
    name: "Cognitive Pro",
    category: "Énergie",
    price: 52.0,
    oldPrice: 65.0,
    rating: 4.9,
    reviews: 201,
    image:
      "/produits/vitalgastrite-capsules.webp",
    naturalPercent: 92,
    benefitType: "Focus",
    benefitValue: 95,
  },
  {
    id: 6,
    name: "Détox Cellulaire",
    category: "Détox",
    price: 48.0,
    oldPrice: null,
    rating: 4.8,
    reviews: 67,
    image:
      "/produits/colon-propre.webp",
    naturalPercent: 100,
    benefitType: "Pureté",
    benefitValue: 87,
  },
  {
    id: 7,
    name: "Vitalité Plus",
    category: "Énergie",
    price: 44.0,
    oldPrice: 54.0,
    rating: 4.6,
    reviews: 89,
    image:
      "/produits/corps-pure.webp",
    naturalPercent: 96,
    benefitType: "Énergie",
    benefitValue: 91,
  },
  {
    id: 8,
    name: "Sérenité Absolue",
    category: "Stress",
    price: 49.0,
    oldPrice: null,
    rating: 4.9,
    reviews: 143,
    image:
      "/produits/digest-health.webp",
    naturalPercent: 99,
    benefitType: "Calme",
    benefitValue: 93,
  },
];

export function ShopProductGrid() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [favorites, setFavorites] = useState<number[]>([]);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image || "/placeholder.svg",
      quantity: 1,
    });
    toast.success("Produit ajouté au panier !");
  };

  const filteredProducts =
    activeCategory === "Tous"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  return (
    <section className="py-6 lg:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all ${activeCategory === cat
                ? "bg-[#FF8C00] text-white shadow-lg shadow-[#FF8C00]/30"
                : "bg-card text-foreground/70 hover:bg-secondary hover:text-primary shadow-sm"
                }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Products Grid - 2 cols mobile, 4 cols desktop */}
        <motion.div
          layout
          className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                }}
              >
                <Card className="group relative overflow-hidden border-0 bg-card rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_15px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1 h-full">
                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-all ${favorites.includes(product.id)
                      ? "bg-red-500 text-white"
                      : "bg-card/80 backdrop-blur-sm text-foreground/40 hover:text-red-500"
                      }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${favorites.includes(product.id) ? "fill-current" : ""}`}
                    />
                  </button>

                  {/* Health Badge */}
                  <div className="absolute left-3 top-3 z-10">
                    <span className="inline-flex items-center rounded-full bg-primary/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-primary-foreground">
                      {product.naturalPercent}% naturel
                    </span>
                  </div>

                  {/* Image Container */}
                  <div className="relative aspect-square overflow-hidden bg-secondary/30 p-4">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />

                  </div>

                  {/* Content */}
                  <div className="p-3 sm:p-4">
                    {/* Product Title - Serif */}
                    <h3 className="font-serif text-sm sm:text-base font-extrabold text-foreground line-clamp-1">
                      {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="mt-1.5 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-[#FF8C00] text-[#FF8C00]" />
                      <span className="text-xs text-foreground/60">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    {/* Benefit Indicator */}
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-[10px] text-foreground/50 mb-1">
                        <span>{product.benefitType}</span>
                        <span>{product.benefitValue}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-500"
                          style={{ width: `${product.benefitValue}%` }}
                        />
                      </div>
                    </div>

                    {/* Price and Cart Button */}
                    <div className="mt-3 flex items-center justify-between gap-1">
                      <div>
                        <span className="text-base sm:text-lg font-bold text-primary block">
                          {product.price.toLocaleString("fr-FR")} Fcfa
                        </span>
                        {product.oldPrice && (
                          <span className="text-xs text-foreground/40 line-through">
                            {product.oldPrice.toLocaleString("fr-FR")} Fcfa
                          </span>
                        )}
                      </div>
                      <Button
                        size="icon"
                        className="h-9 w-9 flex-shrink-0 rounded-full bg-[#FF8C00] text-white shadow-md hover:bg-[#FF8C00]/90 hover:scale-105"
                        onClick={(e) => handleAddToCart(e, product)}
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More */}
        <div className="mt-10 text-center">
          <Button
            variant="outline"
            size="lg"
            className="rounded-full border-primary/20 px-8 text-primary hover:bg-secondary bg-transparent"
          >
            Voir plus de produits
          </Button>
        </div>
      </div>
    </section>
  );
}
