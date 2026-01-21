"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingCart, User, Menu, X, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scrolling when mobile sidebar is open
  useEffect(() => {
    try {
      document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    } catch (e) {
      // ignore server-side or restricted environments
    }
    return () => {
      try {
        document.body.style.overflow = "";
      } catch (e) {}
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: "#boutique", label: "Boutique" },
    { href: "#about", label: "À propos" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sous-navbar contacts & Facebook stylée */}
        <div className="hidden md:flex items-center justify-end gap-8 px-6 py-2 rounded-b-2xl bg-linear-to-r from-[#FFEDD5] via-[#D8F3DC] to-[#FFF5E6] shadow-md text-sm text-primary font-poppins">
          <span className="flex items-center gap-2">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1C7.61 22 2 16.39 2 9.5a1 1 0 0 1 1-1H6.5a1 1 0 0 1 1 1c0 1.35.27 2.67.76 3.88a1 1 0 0 1-.21 1.11l-2.2 2.2z" />
            </svg>
            <a
              href="tel:+2250708912533"
              className="hover:underline font-extrabold"
            >
              +2250708912533
            </a>
          </span>
          <a
            href="https://facebook.com/itnaafrique"
            target="_blank"
            rel="noopener"
            className="flex items-center gap-2 hover:underline"
          >
            <svg width="18" height="18" fill="#1877F3" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0z" />
            </svg>
            Facebook
          </a>
        </div>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img src="/itna.svg" alt="ITNA Logo" className="h-8 w-8" />
            <span className="font-serif text-xl font-semibold text-primary hidden md:inline">
              ITNA - Médecine Naturelle Africaine
            </span>
            <span className="font-poppins text-base font-extrabold text-primary md:hidden flex items-center gap-2">
              <svg
                width="18"
                height="18"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1C7.61 22 2 16.39 2 9.5a1 1 0 0 1 1-1H6.5a1 1 0 0 1 1 1c0 1.35.27 2.67.76 3.88a1 1 0 0 1-.21 1.11l-2.2 2.2z" />
              </svg>
              <span
                role="link"
                tabIndex={0}
                className="hover:underline font-extrabold cursor-pointer"
                onClick={() => (window.location.href = "tel:+2250708912533")}
                onKeyPress={(e) => {
                  if (e.key === "Enter")
                    window.location.href = "tel:+2250708912533";
                }}
              >
                +2250708912533
              </span>
            </span>
          </Link>
          {/* Go to Top is handled globally by components/go-to-top.tsx */}

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="hidden items-center gap-2 rounded-full bg-secondary/50 px-4 py-2 lg:flex">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Dormir mieux, Digestion..."
                className="w-40 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>

            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="h-5 w-5 lg:hidden" />
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <User className="h-5 w-5" />
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Sidebar Menu */}
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            {/* Sidebar */}
            <div className="fixed top-0 left-0 bottom-0 z-60 w-4/5 max-w-xs bg-background shadow-xl p-6 flex flex-col gap-6 md:hidden animate-slide-in">
              <div className="flex justify-between items-center mb-4">
                <span className="font-serif text-lg font-semibold text-primary">
                  Menu.
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-secondary"
                  aria-label="Fermer le menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-base font-medium text-foreground/90 transition-colors hover:text-primary py-2 px-2 rounded"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center gap-2 rounded-full bg-secondary/50 px-4 py-2 mt-auto">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
            </div>
            <style jsx>{`
              @keyframes slide-in {
                from {
                  transform: translateX(-100%);
                }
                to {
                  transform: translateX(0);
                }
              }
              .animate-slide-in {
                animation: slide-in 0.3s cubic-bezier(0.4, 0, 0.2, 1);
              }
            `}</style>
          </>
        )}
      </div>
    </header>
  );
}
