"use client";

import { Star, Plus, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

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
      "https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=400&h=400&fit=crop",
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
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop",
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
      "https://images.unsplash.com/photo-1540845511934-7721dd7adec3?w=400&h=400&fit=crop",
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
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Cognitive Pro",
    category: "Focus",
    price: 52.0,
    oldPrice: 65.0,
    rating: 4.9,
    reviews: 201,
    image:
      "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400&h=400&fit=crop",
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
      "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=400&fit=crop",
  },
];

const categoryColors: Record<string, string> = {
  Stress: "bg-accent/20 text-accent",
  Immunité: "bg-primary/20 text-primary",
  Sommeil: "bg-secondary text-primary",
  Digestion: "bg-accent/20 text-accent",
  Focus: "bg-primary/20 text-primary",
  Détox: "bg-secondary text-primary",
};

export function ProductsGrid() {
  return (
    <section id="boutique" className="bg-secondary/30 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 shadow-sm">
            <Shield className="h-4 w-4 text-accent" />
            <span className="text-sm font-extrabold text-primary">
              Qualité & Sécurité
            </span>
          </div>
          <h2 className="font-serif text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl text-balance">
            Achetez vos médicaments naturels africains
          </h2>
          <p className="mt-4 text-lg font-extrabold text-foreground/70 text-pretty">
            Découvrez notre sélection de produits naturels, testés et approuvés
            pour votre bien-être. Paiement sécurisé, livraison rapide.
          </p>
        </div>

        {/* Category Pills - Horizontal scroll on mobile */}
        <div className="mt-10 flex gap-3 overflow-x-auto pb-4 scrollbar-hide md:justify-center md:flex-wrap">
          {[
            "Tous",
            "Stress",
            "Immunité",
            "Sommeil",
            "Digestion",
            "Focus",
            "Détox",
          ].map((cat, i) => (
            <button
              key={cat}
              className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-all ${
                i === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground/70 hover:bg-secondary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, index) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-0 bg-card shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-1"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-secondary/50">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Quick Add Button */}
                <Button
                  size="icon"
                  className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 hover:scale-110"
                >
                  <Plus className="h-5 w-5" />
                </Button>
                {/* Category Badge */}
                <Badge
                  className={`absolute left-4 top-4 ${categoryColors[product.category]} border-0`}
                >
                  {product.category}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-serif text-lg font-extrabold text-foreground">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < Math.floor(product.rating)
                            ? "fill-accent text-accent"
                            : "fill-muted text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-foreground/60">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xl font-bold text-primary">
                    {product.price.toFixed(2)} Fcfa
                  </span>
                  {product.oldPrice && (
                    <span className="text-sm text-foreground/40 line-through">
                      {product.oldPrice.toFixed(2)} Fcfa
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link href="/boutique">
            <Button
              variant="outline"
              size="lg"
              className="group rounded-full border-primary/20 px-8 text-primary hover:bg-secondary bg-transparent"
            >
              Voir tous les produits
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
