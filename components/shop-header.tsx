"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, ShoppingBag, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { LangToggle } from "@/components/lang-toggle";

const categories = [
  { name: "Tous les produits", href: "/boutique" },
  { name: "Stress & Anxiété", href: "/boutique?cat=stress" },
  { name: "Sommeil", href: "/boutique?cat=sommeil" },
  { name: "Immunité", href: "/boutique?cat=immunite" },
  { name: "Digestion", href: "/boutique?cat=digestion" },
  { name: "Énergie & Focus", href: "/boutique?cat=energie" },
];

const secondaryLinks = [
  { name: "À propos", href: "/a-propos" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
  { name: "CGV", href: "/cgv" },
];

export function ShopHeader() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for header effect
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setIsScrolled(window.scrollY > 20);
    });
  }

  return (
    <>
      {/* Desktop Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 hidden md:block transition-all duration-300 ${isScrolled
            ? "bg-card/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
          }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <img src="/the.png" alt="Planète des Thés" className="h-10 w-10 object-contain" />
              <span className="font-serif text-xl font-semibold text-primary">
                Planète des Thés
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="flex items-center gap-8">
              <Link
                href="/"
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                Accueil
              </Link>
              <div className="group relative">
                <button className="flex items-center gap-1 text-sm font-medium text-primary">
                  Boutique
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="rounded-2xl bg-card p-4 shadow-lg min-w-[200px]">
                    {categories.map((cat) => (
                      <Link
                        key={cat.name}
                        href={cat.href}
                        className="block rounded-lg px-4 py-2 text-sm text-foreground/70 hover:bg-secondary hover:text-primary transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                href="/diagnostic"
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                Diagnostic IA
              </Link>
              <Link
                href="/a-propos"
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                À propos
              </Link>
            </nav>

            {/* Desktop Actions */}
            <div className="flex items-center gap-1 md:gap-2 lg:gap-4">
              <LangToggle />
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-foreground/70 hover:text-primary hover:bg-secondary hidden lg:flex"
              >
                <Search className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-foreground/70 hover:text-primary hover:bg-secondary"
              >
                <User className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-full text-foreground/70 hover:text-primary hover:bg-secondary"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF8C00] text-[10px] font-bold text-white">
                  3
                </span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 z-40 md:hidden bg-card/95 backdrop-blur-md shadow-sm">
        <div className="flex h-16 items-center justify-between px-4">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <Link href="/" className="flex items-center gap-2">
            <img src="/the.png" alt="Planète des Thés" className="h-8 w-8 object-contain" />
            <span className="font-serif text-lg font-semibold text-primary">
              Planète des Thés
            </span>
          </Link>

          <div className="flex items-center gap-0">
            <LangToggle />
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="rounded-full">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />

        {/* Sidebar */}
        <div
          className={`absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-card shadow-xl transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >
          <div className="flex h-full flex-col">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                  <span className="font-serif text-sm font-bold text-primary-foreground">
                    IB
                  </span>
                </div>
                <span className="font-serif text-lg font-semibold text-primary">
                  Menu
                </span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                onClick={() => setIsSidebarOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Sidebar Content */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="mb-6">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/50">
                  Catégories
                </h3>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <Link
                      key={cat.name}
                      href={cat.href}
                      className="block rounded-xl px-4 py-3 text-foreground/70 hover:bg-secondary hover:text-primary transition-colors"
                      onClick={() => setIsSidebarOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/50">
                  Informations
                </h3>
                <div className="space-y-1">
                  {secondaryLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="block rounded-xl px-4 py-3 text-foreground/70 hover:bg-secondary hover:text-primary transition-colors"
                      onClick={() => setIsSidebarOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-border">
              <Button className="w-full rounded-full bg-primary text-primary-foreground">
                Mon Compte
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
