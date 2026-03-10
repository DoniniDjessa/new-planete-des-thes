"use client";

import { useState } from "react";
import { Send, Sparkles, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { SiteConfig } from "@/lib/site-config";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const SUGGESTION_ICONS = [Leaf, Sparkles, Send];

interface MessagePlatformProps {
  config: SiteConfig;
}

export function MessagePlatform({ config }: MessagePlatformProps) {
  const [inputValue, setInputValue] = useState("");
  const [phoneValue, setPhoneValue] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setSending(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: inputValue, phone: phoneValue }),
      });
      if (!res.ok) throw new Error();
      toast.success("Message envoyé avec succès !", { description: "Nous vous répondrons très bientôt." });
      setInputValue("");
      setPhoneValue("");
    } catch {
      toast.error("Erreur", { description: "Impossible d'envoyer le message pour le moment." });
    } finally {
      setSending(false);
    }
  };

  const suggestions = [
    config.contact_suggestion_1,
    config.contact_suggestion_2,
    config.contact_suggestion_3,
  ];

  return (
    <section id="contact-plateforme" className="bg-primary py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-extrabold text-primary-foreground">
                {config.contact_badge}
              </span>
            </div>
            <h2 className="font-poppins text-3xl font-extrabold text-primary-foreground sm:text-4xl lg:text-5xl text-balance">
              {config.contact_title}
            </h2>
            <p className="mt-6 text-lg font-extrabold leading-relaxed text-primary-foreground/80 text-pretty">
              {config.contact_subtitle}
            </p>
            {/* Suggestions */}
            <div className="mt-8 flex flex-col gap-3">
              {suggestions.map((text, i) => {
                const Icon = SUGGESTION_ICONS[i];
                return (
                  <div key={i} className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-accent" />
                    <span className="text-sm font-extrabold text-primary-foreground">{text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <div>
            <Card className="p-6 bg-primary-foreground/10 rounded-3xl shadow-lg">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                <input
                  type="tel"
                  value={phoneValue}
                  onChange={(e) => setPhoneValue(e.target.value)}
                  placeholder="Votre numéro de téléphone (Optionnel)"
                  className="rounded-xl border border-primary/20 px-4 py-3 text-base font-poppins font-extrabold text-foreground placeholder:text-muted-foreground bg-white focus:outline-none focus:ring-2 focus:ring-primary h-12"
                />
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Votre message..."
                  className="min-h-25 rounded-xl border border-primary/20 px-4 py-3 text-base font-poppins font-extrabold text-foreground placeholder:text-muted-foreground bg-white focus:outline-none focus:ring-2 focus:ring-primary h-32 resize-none"
                  required
                />
                <Button
                  type="submit"
                  disabled={sending}
                  className="rounded-full bg-primary text-white font-extrabold px-8 py-4 shadow-lg hover:bg-accent transition-all h-14 flex items-center justify-center gap-2"
                >
                  {sending && <Loader2 className="w-5 h-5 animate-spin" />}
                  <span suppressHydrationWarning>{sending ? "Envoi..." : config.contact_send_btn}</span>
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
