"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function LangToggle() {
    const [lang, setLang] = useState<"fr" | "en">("fr");

    const toggleLang = () => {
        setLang(lang === "fr" ? "en" : "fr");
        // You can integrate real i18n logic here later (e.g., next-intl, router.push)
    };

    return (
        <Button variant="ghost" size="icon" onClick={toggleLang} className="rounded-full text-foreground/70 hover:text-primary hover:bg-secondary">
            {/* 
        Using simple visual icons/flags instead of text as requested. 
        🇫🇷 and 🇬🇧 are universally understood emojis, acting as icons.
      */}
            <span className="text-xl leading-none">{lang === "fr" ? "🇫🇷" : "🇬🇧"}</span>
            <span className="sr-only">Toggle Language</span>
        </Button>
    );
}
