"use client";

import { useState } from "react";
import { Send, Sparkles, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { SiteConfig } from "@/lib/site-config";

const SUGGESTION_ICONS = [Leaf, Sparkles, Send];

interface MessagePlatformProps {
  config: SiteConfig;
}

export function MessagePlatform({ config }: MessagePlatformProps) {
  const [inputValue, setInputValue] = useState("");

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
                onSubmit={(e) => { e.preventDefault(); setInputValue(""); }}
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
                  {config.contact_send_btn}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
