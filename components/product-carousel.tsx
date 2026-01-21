"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const featuredProducts = [
  {
    id: 1,
    name: "Complexe Adaptogène Premium",
    subtitle: "Formule anti-stress",
    price: 59.0,
    bgColor: "bg-secondary",
    image:
      "https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=500&h=500&fit=crop",
    badges: ["Concentration: 98%", "Bio-disponibilité: Élevée"],
  },
  {
    id: 2,
    name: "Immuno Shield Pro",
    subtitle: "Défenses naturelles",
    price: 49.0,
    bgColor: "bg-[#FFF5E6]",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop",
    badges: ["100% Naturel", "Efficacité prouvée"],
  },
  {
    id: 3,
    name: "Nuit Sereine Elite",
    subtitle: "Sommeil réparateur",
    price: 54.0,
    bgColor: "bg-[#E8F4EA]",
    image:
      "https://images.unsplash.com/photo-1540845511934-7721dd7adec3?w=500&h=500&fit=crop",
    badges: ["Sans accoutumance", "Action rapide"],
  },
  {
    id: 4,
    name: "Cognitive Pro Max",
    subtitle: "Performance mentale",
    price: 65.0,
    bgColor: "bg-[#F0E6FF]",
    image:
      "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=500&h=500&fit=crop",
    badges: ["Nootropiques", "Focus optimal"],
  },
];

export function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-primary sm:text-3xl">
              Produits en vedette
            </h2>
            <p className="mt-1 text-sm text-foreground/60">
              Nos formulations les plus populaires
            </p>
          </div>

          {/* Desktop Navigation Arrows */}
          <div className="hidden sm:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-primary/20 hover:bg-secondary bg-transparent"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="h-5 w-5 text-primary" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-primary/20 hover:bg-secondary bg-transparent"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="h-5 w-5 text-primary" />
            </Button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="shrink-0 snap-start"
            >
              <Card
                className={`relative w-70 sm:w-75 overflow-hidden border-0 ${product.bgColor} rounded-3xl shadow-lg`}
              >
                {/* Floating Badges */}
                <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap gap-2">
                  {product.badges.map((badge, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center rounded-full bg-card/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-primary shadow-sm"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Product Image */}
                <div className="aspect-square p-8 flex items-center justify-center">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="h-full w-full object-contain drop-shadow-lg"
                  />
                </div>

                {/* Product Info */}
                <div className="p-5 pt-0">
                  <h3 className="font-serif text-lg font-extrabold text-foreground">
                    {product.name}
                  </h3>
                  <p className="text-sm text-foreground/60">
                    {product.subtitle}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">
                      {product.price.toFixed(2)} Fcfa
                    </span>
                    <Button className="rounded-full bg-[#FF8C00] hover:bg-[#FF8C00]/90 text-white px-6 shadow-lg shadow-[#FF8C00]/20">
                      Acheter
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
