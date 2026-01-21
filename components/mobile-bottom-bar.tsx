"use client";

import { Home, Heart, ShoppingBag, User, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navItems = [
  { icon: Home, label: "Accueil", href: "/" },
  { icon: Heart, label: "Favoris", href: "/favoris" },
  { icon: ShoppingBag, label: "Panier", href: "/panier" },
  { icon: User, label: "Compte", href: "/compte" },
];

export function MobileBottomBar() {
  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
    >
      {/* Curved Background with concave cutout */}
      <div className="relative">
        {/* SVG for curved top edge */}
        <svg
          className="absolute -top-5 left-0 right-0 w-full h-6"
          viewBox="0 0 390 24"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 24V6C0 2.68629 2.68629 0 6 0H156C159.314 0 162.058 2.03059 164.5 4.5C170.5 10.5 180.5 16 195 16C209.5 16 219.5 10.5 225.5 4.5C227.942 2.03059 230.686 0 234 0H384C387.314 0 390 2.68629 390 6V24H0Z"
            className="fill-card"
          />
        </svg>

        {/* Main bar background */}
        <div className="bg-card pt-1 pb-6 px-4 shadow-[0_-10px_40px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-around">
            {/* Left items */}
            {navItems.slice(0, 2).map((item, index) => {
              const isActive = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Link
                    href={item.href}
                    className={`flex flex-col items-center gap-1 py-2 px-4 transition-colors ${
                      isActive
                        ? "text-[#FF8C00]"
                        : "text-foreground/60 hover:text-primary"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="text-[10px] font-medium">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              );
            })}

            {/* Center FAB spacer */}
            <div className="w-16" />

            {/* Right items */}
            {navItems.slice(2).map((item, index) => {
              const isActive = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index + 2) * 0.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Link
                    href={item.href}
                    className={`flex flex-col items-center gap-1 py-2 px-4 transition-colors ${
                      isActive
                        ? "text-[#FF8C00]"
                        : "text-foreground/60 hover:text-primary"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="text-[10px] font-medium">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Action Button - Scanner */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 20,
          delay: 0.3,
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute left-1/2 -translate-x-1/2 -top-7"
      >
        <a
          href="tel:+2250708912533"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#FF8C00] text-white shadow-lg shadow-[#FF8C00]/30"
          aria-label="Appeler +2250708912533"
        >
          <Phone className="h-6 w-6" />
          <span className="sr-only">Appeler +2250708912533</span>
        </a>
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-extrabold text-white/90">
          +2250708912533
        </div>
      </motion.div>
    </motion.nav>
  );
}
