import Link from "next/link";
import { Truck, Shield, CreditCard, Instagram, Facebook, Twitter } from "lucide-react";
import type { SiteConfig } from "@/lib/site-config";

interface FooterProps {
  config: SiteConfig;
}

export function Footer({ config }: FooterProps) {
  return (
    <footer className="bg-background">
      {/* Trust Bar */}
      <div className="border-b border-border/50 bg-secondary/30 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-foreground/70">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-accent" />
              <span>{config.footer_delivery}</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-accent" />
              <span>{config.footer_payment}</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent" />
              <span>{config.footer_certified}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-2">
                <img src="/the.png" alt="Planète des Thés" className="h-8 w-8 object-contain" />
                <span className="font-serif text-xl font-semibold text-primary">
                  Planète des Thés
                </span>
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-foreground/60">
                {config.footer_tagline}
              </p>
              {/* Social */}
              <div className="mt-6 flex gap-4">
                <a href={config.footer_instagram_url}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href={config.footer_facebook_url} target="_blank" rel="noopener"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Links col 2 */}
            <div>
              <h4 className="font-serif text-lg font-semibold text-foreground">Boutique</h4>
              <ul className="mt-4 space-y-3">
                {["Stress & Anxiété", "Immunité", "Sommeil", "Digestion", "Énergie", "Détox"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-sm text-foreground/60 transition-colors hover:text-primary">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Links col 3 */}
            <div>
              <h4 className="font-serif text-lg font-semibold text-foreground">Produits</h4>
              <ul className="mt-4 space-y-3">
                {["Produits naturels", "Plantes africaines", "Remèdes traditionnels", "Programme Fidélité", "Carte Cadeau"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-sm text-foreground/60 transition-colors hover:text-primary">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-serif text-lg font-semibold text-foreground">À Propos</h4>
              <ul className="mt-4 space-y-3">
                {["Notre Histoire", "Nos Engagements", "Qualité & Certifications", "Presse", "Contact"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-sm text-foreground/60 transition-colors hover:text-primary">{item}</Link>
                  </li>
                ))}
              </ul>
              {/* Contact info */}
              <div className="mt-6 space-y-2 text-sm text-foreground/60">
                <p>📞 {config.footer_phone}</p>
                <p>✉️ {config.footer_email}</p>
                <p>📍 {config.footer_address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/50 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-foreground/50">{config.footer_copyright}</p>
            <div className="flex gap-6 text-sm text-foreground/50">
              <Link href="#" className="hover:text-primary">Mentions légales</Link>
              <Link href="#" className="hover:text-primary">CGV</Link>
              <Link href="#" className="hover:text-primary">Confidentialité</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
