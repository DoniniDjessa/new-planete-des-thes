"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Content */}
          <div className="animate-fade-in-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-extrabold text-primary">
                Achetez vos médicaments naturels africains en ligne
              </span>
            </div>

            <h1 className="font-poppins text-4xl font-extrabold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl text-balance">
              Boutique de Médecine Naturelle Africaine
            </h1>

            <p className="mt-6 text-lg font-extrabold font-serif leading-relaxed text-foreground/80 text-pretty">
              Achetez directement vos remèdes et produits naturels africains.
              Livraison rapide, paiement sécurisé, qualité certifiée.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="group gap-2 rounded-full bg-primary px-8 py-6 text-base font-extrabold text-primary-foreground shadow-[0_10px_30px_rgba(27,67,50,0.3)] transition-all hover:shadow-[0_15px_40px_rgba(27,67,50,0.4)]"
                href="#boutique"
              >
                Accéder à la boutique
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-accent" />
                <span className="text-sm text-foreground/70">
                  Plantes africaines certifiées
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-accent" />
                <span className="text-sm text-foreground/70">
                  Remèdes naturels
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-accent" />
                <span className="text-sm text-foreground/70">
                  Origine Afrique
                </span>
              </div>
            </div>
          </div>

          {/* Hero Image with Floating Badges */}
          <div className="relative animate-fade-in">
            <div className="relative aspect-square">
              {/* Main plant image */}
              <div className="absolute inset-0 overflow-hidden rounded-[3rem] bg-secondary/50">
                <img
                  src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&h=800&fit=crop"
                  alt="Plante médicinale Ashwagandha"
                  className="h-full w-full object-cover animate-float"
                />
              </div>

              {/* Floating badges */}
              <div className="absolute -left-4 top-1/4 animate-float-delayed rounded-2xl bg-card/90 p-4 shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20">
                    <span className="text-lg font-bold text-accent">98%</span>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60">Concentration</p>
                    <p className="text-sm font-semibold text-foreground">
                      Active
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/3 animate-float rounded-2xl bg-card/90 p-4 shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60">Récolte</p>
                    <p className="text-sm font-semibold text-foreground">
                      Éthique
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-8 left-1/4 animate-float-delayed rounded-2xl bg-card/90 p-4 shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/60">Formule</p>
                    <p className="text-sm font-semibold text-foreground">
                      Brevetée
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
