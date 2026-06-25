"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowLeft, Save, Loader2, Info } from "lucide-react";
import Link from "next/link";

interface ConfigItem {
    key: string;
    value: string;
    label: string;
    section: string;
}

const SECTION_HELPERS: Record<string, string> = {
    hero: "Modifiez ici le texte d'accueil principal de votre site (le gros titre, le petit texte en dessous et le texte du bouton).",
    colors: "Tapez le code de vos couleurs (ex: #1B4332). Laissez les valeurs par défaut si vous n'êtes pas sûr.",
    banner: "Ceci est le petit bandeau défilant tout en haut de la page d'accueil.",
    trust: "Les 3 arguments clés de votre boutique pour rassurer vos clients (ex: 100% naturel).",
    footer: "Vos informations de contact tout en bas de toutes les pages (adresse, téléphone, email)."
};

export default function SiteConfigPage() {
    const [configs, setConfigs] = useState<ConfigItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [savingKeys, setSavingKeys] = useState<Record<string, boolean>>({});
    const [drafts, setDrafts] = useState<Record<string, string>>({});

    useEffect(() => {
        fetch("/api/admin/site-config")
            .then((res) => res.json())
            .then((data) => {
                setConfigs(data || []);
                setIsLoading(false);
            })
            .catch((err) => {
                console.error(err);
                toast.error("Erreur lors du chargement des configurations");
                setIsLoading(false);
            });
    }, []);

    const handleUpdate = async (key: string) => {
        const value = drafts[key] !== undefined ? drafts[key] : (configs.find(c => c.key === key)?.value ?? "");
        setSavingKeys((prev) => ({ ...prev, [key]: true }));
        try {
            const res = await fetch("/api/admin/site-config", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ key, value }),
            });

            if (!res.ok) throw new Error("Erreur de sauvegarde");

            setConfigs((prev) => prev.map(c => c.key === key ? { ...c, value } : c));
            setDrafts((prev) => { const next = { ...prev }; delete next[key]; return next; });
            toast.success("Mise à jour réussie");
        } catch (error: any) {
            toast.error(error.message || "Une erreur est survenue");
        } finally {
            setSavingKeys((prev) => ({ ...prev, [key]: false }));
        }
    };

    const handleChange = (key: string, newValue: string) => {
        setDrafts((prev) => ({ ...prev, [key]: newValue }));
    };

    if (isLoading) {
        return (
            <div className="flex h-[50vh] items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    // Group configs by section
    const sections = configs.reduce((acc, curr) => {
        if (!acc[curr.section]) acc[curr.section] = [];
        acc[curr.section].push(curr);
        return acc;
    }, {} as Record<string, ConfigItem[]>);

    return (
        <div className="max-w-4xl mx-auto p-6 md:p-8">
            <div className="flex items-center gap-4 mb-8">
                <Link href="/jack-admin">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-2xl font-bold">Configuration du Site</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Modifiez simplement les textes de votre site internet ici.
                    </p>
                </div>
            </div>

            <div className="space-y-12">
                {Object.entries(sections).map(([sectionName, items]) => (
                    <div key={sectionName} className="bg-card border rounded-xl overflow-hidden shadow-sm">
                        <div className="bg-muted px-6 py-4 border-b flex items-center gap-3">
                            <h2 className="text-lg font-bold capitalize">{sectionName}</h2>
                        </div>

                        <div className="px-6 pb-6 pt-4 space-y-6">
                            {SECTION_HELPERS[sectionName] && (
                                <div className="flex gap-2 text-sm text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400 p-3 rounded-lg border border-blue-100 dark:border-blue-800">
                                    <Info className="w-5 h-5 flex-shrink-0" />
                                    <p>{SECTION_HELPERS[sectionName]}</p>
                                </div>
                            )}

                            <div className="grid gap-6">
                                {items.map((item) => (
                                    <div key={item.key} className="flex flex-col gap-2">
                                        <Label htmlFor={item.key} className="font-semibold text-base flex items-center gap-2">
                                            {item.label}
                                            {drafts[item.key] !== undefined && (
                                                <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" title="Modification non sauvegardée" />
                                            )}
                                        </Label>
                                        <div className="flex gap-2 relative">
                                            <Input
                                                id={item.key}
                                                value={drafts[item.key] !== undefined ? drafts[item.key] : (item.value || "")}
                                                onChange={(e) => handleChange(item.key, e.target.value)}
                                                className="flex-1 bg-background"
                                            />
                                            <Button
                                                onClick={() => handleUpdate(item.key)}
                                                disabled={savingKeys[item.key]}
                                                className={`min-w-[120px] ${drafts[item.key] !== undefined ? "ring-1 ring-amber-400" : ""}`}
                                            >
                                                {savingKeys[item.key] ? (
                                                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sauvegarde</>
                                                ) : (
                                                    <><Save className="w-4 h-4 mr-2" /> Enregistrer</>
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
