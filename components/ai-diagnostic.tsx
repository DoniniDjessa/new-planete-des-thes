"use client"

import { useState } from "react"
import { Send, Sparkles, Brain, Leaf, HeartPulse } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const suggestions = [
  { icon: Brain, text: "Je me sens souvent fatigué(e)" },
  { icon: HeartPulse, text: "J'ai du mal à gérer mon stress" },
  { icon: Leaf, text: "Ma digestion est difficile" },
]

export function AIDiagnostic() {
  const [inputValue, setInputValue] = useState("")

  return (
    <section id="diagnostic" className="bg-primary py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-primary-foreground">
                Intelligence Artificielle
              </span>
            </div>
            
            <h2 className="font-serif text-3xl font-semibold text-primary-foreground sm:text-4xl lg:text-5xl text-balance">
              Assistant Phyto-IA
            </h2>
            
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80 text-pretty">
              Décrivez vos besoins (fatigue, stress, douleurs) et laissez notre 
              algorithme sélectionner vos actifs. Notre IA analyse vos symptômes 
              et vous propose un protocole personnalisé.
            </p>

            {/* Features */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Analyse en temps réel",
                "Recommandations personnalisées",
                "Suivi de progression",
                "Ajustements automatiques",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                  </div>
                  <span className="text-sm text-primary-foreground/80">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Interface */}
          <Card className="overflow-hidden border-0 bg-card shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
            {/* Chat Header */}
            <div className="border-b border-border/50 bg-secondary/30 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                  <Sparkles className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Phyto-IA</p>
                  <p className="text-xs text-foreground/60">En ligne - Prêt à vous aider</p>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-6">
              {/* AI Message */}
              <div className="mb-6">
                <div className="inline-block rounded-2xl rounded-tl-sm bg-secondary p-4">
                  <p className="text-sm text-foreground">
                    Bonjour ! Je suis votre assistant Phyto-IA. Comment puis-je 
                    vous aider aujourd'hui ? Décrivez-moi vos besoins ou symptômes.
                  </p>
                </div>
              </div>

              {/* Suggestion Chips */}
              <div className="mb-6 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion.text}
                    onClick={() => setInputValue(suggestion.text)}
                    className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/70 transition-all hover:border-primary hover:text-primary"
                  >
                    <suggestion.icon className="h-4 w-4" />
                    {suggestion.text}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Décrivez vos symptômes..."
                  className="flex-1 rounded-full border border-border bg-background px-5 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <Button
                  size="icon"
                  className="h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-lg"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
