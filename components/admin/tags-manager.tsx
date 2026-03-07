"use client";

import { useState, useEffect } from "react";
import { Plus, Loader2, X, Tag, Leaf, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface Tag { id: string; type: string; name: string; }

export function TagsManager() {
    const [tags, setTags] = useState<Tag[]>([]);
    const [loading, setLoading] = useState(true);
    const [subtab, setSubtab] = useState<"ingredient" | "symptom" | "maladie">("ingredient");
    const [newTag, setNewTag] = useState("");
    const [adding, setAdding] = useState(false);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    useEffect(() => { load(); }, []);

    async function load() {
        setLoading(true);
        try {
            const res = await fetch("/api/admin/tags");
            const data = await res.json();
            setTags(Array.isArray(data) ? data : []);
        } catch { toast.error("Erreur de chargement des tags"); }
        finally { setLoading(false); }
    }

    async function addTag() {
        if (!newTag.trim()) return;
        setAdding(true);
        try {
            const res = await fetch("/api/admin/tags", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ type: subtab, name: newTag.trim() }),
            });
            if (!res.ok) { const e = await res.json(); throw new Error(e.error); }
            const created = await res.json();
            setTags(prev => [...prev, created]);
            setNewTag("");
            toast.success("✅ Tag ajouté !");
        } catch (e: any) { toast.error(e.message || "Erreur"); }
        finally { setAdding(false); }
    }

    async function deleteTag(id: string) {
        setDeletingId(id);
        try {
            const res = await fetch("/api/admin/tags", {
                method: "DELETE", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });
            if (!res.ok) throw new Error();
            setTags(prev => prev.filter(t => t.id !== id));
        } catch { toast.error("Erreur de suppression"); }
        finally { setDeletingId(null); }
    }

    const filtered = tags.filter(t => t.type === subtab).sort((a, b) => a.name.localeCompare(b.name));

    return (
        <div className="h-full flex flex-col space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="font-semibold text-sm">🏷️ Gestion des tags</h2>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                        Les tags sont les ingrédients et symptômes disponibles à la sélection lors de la création ou modification d'un produit.
                    </p>
                </div>
                <Button variant="outline" size="sm" onClick={load} disabled={loading} className="h-7 text-xs">
                    <RefreshCw className={`w-3 h-3 mr-1.5 ${loading ? "animate-spin" : ""}`} />Actualiser
                </Button>
            </div>

            {/* Subtabs */}
            <div className="flex gap-1 bg-muted p-0.5 rounded-lg self-start">
                {([["ingredient", "🌿 Ingrédients"], ["symptom", "💊 Symptômes"], ["maladie", "🦠 Maladies"]] as const).map(([t, label]) => (
                    <button key={t} onClick={() => setSubtab(t)}
                        className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all
              ${subtab === t ? "bg-white shadow text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                        {label} ({tags.filter(x => x.type === t).length})
                    </button>
                ))}
            </div>

            {/* Add new */}
            <div className="flex gap-2">
                <Input
                    value={newTag}
                    onChange={e => setNewTag(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && addTag()}
                    placeholder={subtab === "ingredient" ? "Ex: Moringa, Gingembre…" : subtab === "symptom" ? "Ex: Stress chronique, Insomnie…" : "Ex: Gastrite, Paludisme, Diabète…"}
                    className="flex-1 h-9"
                />
                <Button onClick={addTag} disabled={adding || !newTag.trim()} className="h-9 gap-1.5">
                    {adding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                    Ajouter
                </Button>
            </div>
            <p className="text-[10px] text-muted-foreground italic -mt-2">
                💡 Tip : Appuyez sur Entrée pour ajouter rapidement.
            </p>

            {/* Tags list */}
            {loading ? (
                <div className="flex items-center gap-2 text-xs text-muted-foreground py-8">
                    <Loader2 className="w-4 h-4 animate-spin" />Chargement…
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                    {subtab === "ingredient" ? <Leaf className="w-10 h-10 mx-auto mb-3 opacity-20" /> : <Tag className="w-10 h-10 mx-auto mb-3 opacity-20" />}
                    <p className="text-sm font-medium">Aucun {subtab === "ingredient" ? "ingrédient" : "symptôme"} pour le moment</p>
                    <p className="text-xs mt-1">Ajoutez-en un avec le champ ci-dessus.</p>
                </div>
            ) : (
                <div className="flex-1 overflow-y-auto">
                    <div className="flex flex-wrap gap-2">
                        {filtered.map(tag => (
                            <span key={tag.id}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium group
                  ${subtab === "ingredient" ? "bg-secondary/50 border-secondary text-primary" : "bg-accent/10 border-accent/20 text-accent-foreground"}`}>
                                {tag.name}
                                <button onClick={() => deleteTag(tag.id)} disabled={deletingId === tag.id}
                                    className="opacity-40 hover:opacity-100 transition-opacity ml-0.5 rounded-full hover:bg-red-100 hover:text-red-600 p-0.5">
                                    {deletingId === tag.id ? <Loader2 className="w-2.5 h-2.5 animate-spin" /> : <X className="w-2.5 h-2.5" />}
                                </button>
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
