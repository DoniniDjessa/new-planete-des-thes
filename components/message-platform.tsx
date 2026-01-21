"use client";

import { useState } from "react";
import { Send, Sparkles, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const suggestions = [
  { icon: Leaf, text: "Demander un produit spécifique" },
  { icon: Sparkles, text: "Obtenir des conseils d'utilisation" },
  { icon: Send, text: "Suivi de commande ou livraison" },
];

export function MessagePlatform() {
  const [inputValue, setInputValue] = useState("");

  return (
    <section id="contact-plateforme" className="bg-primary py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-extrabold text-primary-foreground">
                Envoyez un message à la plateforme
              </span>
            </div>
            <h2 className="font-poppins text-3xl font-extrabold text-primary-foreground sm:text-4xl lg:text-5xl text-balance">
              Besoin d'aide ou d'information ?
            </h2>
            <p className="mt-6 text-lg font-extrabold leading-relaxed text-primary-foreground/80 text-pretty">
              Posez votre question ou demande, notre équipe vous répondra
              rapidement pour faciliter votre achat ou suivi.
            </p>
            {/* Suggestions */}
            <div className="mt-8 flex flex-col gap-3">
              {suggestions.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <s.icon className="h-5 w-5 text-accent" />
                  <span className="text-sm font-extrabold text-primary-foreground">
                    {s.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Form */}
          <div>
            <Card className="p-6 bg-primary-foreground/10 rounded-3xl shadow-lg">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setInputValue("");
                  // Ici, vous pouvez ajouter l'envoi réel du message
                }}
                className="flex flex-col gap-4"
              >
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Votre message..."
                  className="min-h-25 rounded-xl border border-primary/20 px-4 py-3 text-base font-poppins font-extrabold text-foreground placeholder:text-muted-foreground bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <Button
                  type="submit"
                  className="rounded-full bg-primary text-white font-extrabold px-8 py-4 shadow-lg hover:bg-accent transition-all"
                >
                  Envoyer
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
