"use client";

import { useState, useEffect } from "react";
import {
    X, Save, ArrowRight, ArrowLeft, Loader2, Upload, Star,
    CheckSquare, Square, Plus, Tag, Package, Leaf
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ImageUploader } from "@/components/admin/image-uploader";
import { imgSrc } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────
interface Tag { id: string; type: string; name: string; }
interface ProductFormData {
    id?: string;
    type: "product" | "kit";
    name: string;
    category: string;
    price: number | "";
    old_price: number | "";
    rating: number;
    reviews: number;
    description: string;
    image: string;
    ingredients: string[];
    symptoms: string[];
    natural_percent: number;
}

interface ProductModalProps {
    open: boolean;
    onClose: () => void;
    onSaved: () => void;
    initialData?: Partial<ProductFormData> & { id?: string };
    mode: "create" | "edit";
}

const EMPTY: ProductFormData = {
    type: "product", name: "", category: "", price: "", old_price: "",
    rating: 5.0, reviews: 0, description: "", image: "",
    ingredients: [], symptoms: [], natural_percent: 100,
};

const STEPS = [
    { id: 1, icon: "📝", label: "Informations" },
    { id: 2, icon: "🌿", label: "Ingrédients" },
    { id: 3, icon: "💊", label: "Symptômes" },
    { id: 4, icon: "🖼️", label: "Image" },
    { id: 5, icon: "✅", label: "Validation" },
];

// ─── Tag Checkbox Group ────────────────────────────────────────────
function TagCheckGroup({
    allTags, selected, onToggle, type, label, emptyLabel,
}: {
    allTags: Tag[]; selected: string[]; onToggle: (name: string) => void;
    type: string; label: string; emptyLabel: string;
}) {
    const [search, setSearch] = useState("");
    const [newTag, setNewTag] = useState("");
    const [adding, setAdding] = useState(false);
    const [tags, setTags] = useState<Tag[]>(allTags);

    useEffect(() => { setTags(allTags); }, [allTags]);

    const filtered = tags.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));

    async function addCustom() {
        if (!newTag.trim()) return;
        setAdding(true);
        const res = await fetch("/api/admin/tags", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ type, name: newTag.trim() }),
        });
        if (res.ok) {
            const created = await res.json();
            setTags(prev => [...prev, created].sort((a, b) => a.name.localeCompare(b.name)));
            onToggle(created.name);
            setNewTag("");
        }
        setAdding(false);
    }

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">{label}</h3>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    {selected.length} sélectionné{selected.length !== 1 ? "s" : ""}
                </span>
            </div>

            {/* Search */}
            <Input placeholder="Rechercher…" value={search} onChange={e => setSearch(e.target.value)} className="h-8 text-xs" />

            {/* Tags grid */}
            <div className="grid grid-cols-2 gap-1.5 max-h-52 overflow-y-auto pr-1">
                {filtered.length === 0 ? (
                    <p className="col-span-2 text-xs text-muted-foreground py-4 text-center">{emptyLabel}</p>
                ) : filtered.map(tag => {
                    const checked = selected.includes(tag.name);
                    return (
                        <button key={tag.id} type="button" onClick={() => onToggle(tag.name)}
                            className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-left text-xs font-medium transition-all
                ${checked
                                    ? "bg-primary/10 border-primary/30 text-primary"
                                    : "bg-muted/40 border-transparent text-foreground/70 hover:border-border hover:bg-muted"}`}>
                            {checked ? <CheckSquare className="w-3.5 h-3.5 flex-shrink-0" /> : <Square className="w-3.5 h-3.5 flex-shrink-0 opacity-40" />}
                            <span className="truncate">{tag.name}</span>
                        </button>
                    );
                })}
            </div>

            {/* Add custom tag */}
            <div className="flex gap-2 items-center border-t pt-2">
                <Input placeholder={`Nouveau: ex. ${type === "ingredient" ? "Baobab" : "Fatigue chronique"}`}
                    value={newTag} onChange={e => setNewTag(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && addCustom()}
                    className="flex-1 h-8 text-xs" />
                <Button size="sm" variant="outline" onClick={addCustom} disabled={adding || !newTag.trim()} className="h-8 px-2">
                    {adding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                </Button>
            </div>
            <p className="text-[10px] text-muted-foreground italic">
                💡 Si un tag n'existe pas encore, écrivez-le et appuyez Entrée — il sera créé et automatiquement sélectionné.
            </p>
        </div>
    );
}

// ─── Main Modal ────────────────────────────────────────────────────
export function ProductModal({ open, onClose, onSaved, initialData, mode }: ProductModalProps) {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState<ProductFormData>({ ...EMPTY, ...initialData });
    const [saving, setSaving] = useState(false);
    const [allTags, setAllTags] = useState<Tag[]>([]);
    const [tagsLoading, setTagsLoading] = useState(false);

    useEffect(() => {
        if (open) {
            setForm({ ...EMPTY, ...initialData });
            setStep(1);
            loadTags();
        }
    }, [open, initialData]);

    async function loadTags() {
        setTagsLoading(true);
        try {
            const res = await fetch("/api/admin/tags");
            const data = await res.json();
            setAllTags(Array.isArray(data) ? data : []);
        } catch { /* ignore */ }
        finally { setTagsLoading(false); }
    }

    function toggleTag(field: "ingredients" | "symptoms", name: string) {
        setForm(prev => {
            const arr = prev[field];
            return { ...prev, [field]: arr.includes(name) ? arr.filter(x => x !== name) : [...arr, name] };
        });
    }

    function set<K extends keyof ProductFormData>(key: K, value: ProductFormData[K]) {
        setForm(prev => ({ ...prev, [key]: value }));
    }

    const ingredientTags = allTags.filter(t => t.type === "ingredient");
    const symptomTags = allTags.filter(t => t.type === "symptom");

    // Validation per step
    function canProceed() {
        if (step === 1) return form.name.trim() && form.category.trim() && form.price !== "" && Number(form.price) > 0;
        return true;
    }

    async function save() {
        setSaving(true);
        try {
            const payload = {
                ...form,
                price: Number(form.price),
                old_price: form.old_price !== "" ? Number(form.old_price) : null,
                id: initialData?.id,
            };
            const res = await fetch("/api/admin/products", {
                method: mode === "create" ? "POST" : "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            if (!res.ok) throw new Error();
            toast.success(mode === "create" ? "✅ Produit créé avec succès !" : "✅ Produit mis à jour !");
            onSaved();
            onClose();
        } catch { toast.error("Erreur lors de la sauvegarde"); }
        finally { setSaving(false); }
    }

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-card rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b flex-shrink-0">
                    <div>
                        <p className="font-bold text-base">
                            {mode === "create" ? "➕ Nouveau produit" : "✏️ Modifier le produit"}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            {mode === "create" ? "Suivez les étapes pour ajouter un produit à la boutique." : `Modification de : ${form.name}`}
                        </p>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-muted transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Step indicator */}
                <div className="px-6 pt-4 pb-2 flex-shrink-0">
                    <div className="flex gap-1 items-center">
                        {STEPS.map((s, i) => (
                            <div key={s.id} className="flex items-center gap-1 flex-1">
                                <button onClick={() => step > s.id - 1 && setStep(s.id)}
                                    className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all
                    ${step === s.id ? "bg-primary text-primary-foreground shadow" :
                                            step > s.id ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}>
                                    <span>{s.icon}</span>
                                    <span className="hidden sm:inline">{s.label}</span>
                                </button>
                                {i < STEPS.length - 1 && (
                                    <div className={`h-px flex-1 ${step > s.id ? "bg-primary/30" : "bg-border"}`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-6 py-4">

                    {/* ── Step 1: Basic Info ── */}
                    {step === 1 && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Type</label>
                                    <p className="text-[10px] text-muted-foreground italic mb-1">Produit individuel ou kit groupé</p>
                                    <div className="flex gap-2">
                                        {(["product", "kit"] as const).map(t => (
                                            <button key={t} type="button" onClick={() => set("type", t)}
                                                className={`flex-1 py-2 rounded-lg border text-xs font-semibold transition-all
                          ${form.type === t ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/40"}`}>
                                                {t === "product" ? "🌿 Produit" : "📦 Kit"}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Catégorie</label>
                                    <p className="text-[10px] text-muted-foreground italic mb-1">Ex: Immunité, Stress, Sommeil…</p>
                                    <Input value={form.category} onChange={e => set("category", e.target.value)} className="mt-1" />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold uppercase text-muted-foreground">Nom du produit *</label>
                                <p className="text-[10px] text-muted-foreground italic mb-1">Nom affiché dans la boutique</p>
                                <Input value={form.name} onChange={e => set("name", e.target.value)} className="mt-1" placeholder="Ex: Immuno Shield+" />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Prix (Fcfa) *</label>
                                    <p className="text-[10px] text-muted-foreground italic mb-1">Prix de vente actuel</p>
                                    <Input type="number" value={form.price} onChange={e => set("price", e.target.value ? Number(e.target.value) : "")} className="mt-1" placeholder="39000" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Ancien prix</label>
                                    <p className="text-[10px] text-muted-foreground italic mb-1">Barré si en promotion</p>
                                    <Input type="number" value={form.old_price} onChange={e => set("old_price", e.target.value ? Number(e.target.value) : "")} className="mt-1" placeholder="— (optionnel)" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Note (sur 5)</label>
                                    <p className="text-[10px] text-muted-foreground italic mb-1">Ex: 4.8</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={e => set("rating", Math.min(5, Math.max(0, Number(e.target.value))))} className="flex-1" />
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} onClick={() => set("rating", i + 1)}
                                                    className={`w-4 h-4 cursor-pointer ${i < Math.round(form.rating) ? "fill-accent text-accent" : "fill-muted text-muted"}`} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Nombre d'avis</label>
                                    <p className="text-[10px] text-muted-foreground italic mb-1">Affiché entre parenthèses</p>
                                    <Input type="number" value={form.reviews} onChange={e => set("reviews", Number(e.target.value))} className="mt-1" />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold uppercase text-muted-foreground">Description</label>
                                <p className="text-[10px] text-muted-foreground italic mb-1">Affiché sur la fiche produit</p>
                                <Textarea value={form.description} onChange={e => set("description", e.target.value)} rows={3} className="mt-1 text-sm" placeholder="Décrivez les bienfaits du produit…" />
                            </div>

                            <div>
                                <label className="text-xs font-bold uppercase text-muted-foreground">% Naturel</label>
                                <p className="text-[10px] text-muted-foreground italic mb-1">Affiché en badge (ex: 98%)</p>
                                <Input type="number" min="0" max="100" value={form.natural_percent} onChange={e => set("natural_percent", Number(e.target.value))} className="mt-1 w-32" />
                            </div>
                        </div>
                    )}

                    {/* ── Step 2: Ingredients ── */}
                    {step === 2 && (
                        tagsLoading ? (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground py-10">
                                <Loader2 className="w-4 h-4 animate-spin" />Chargement des ingrédients…
                            </div>
                        ) : (
                            <TagCheckGroup
                                allTags={ingredientTags}
                                selected={form.ingredients}
                                onToggle={name => toggleTag("ingredients", name)}
                                type="ingredient"
                                label="Ingrédients actifs"
                                emptyLabel="Aucun ingrédient trouvé. Ajoutez-en un ci-dessous."
                            />
                        )
                    )}

                    {/* ── Step 3: Symptoms ── */}
                    {step === 3 && (
                        tagsLoading ? (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground py-10">
                                <Loader2 className="w-4 h-4 animate-spin" />Chargement des symptômes…
                            </div>
                        ) : (
                            <TagCheckGroup
                                allTags={symptomTags}
                                selected={form.symptoms}
                                onToggle={name => toggleTag("symptoms", name)}
                                type="symptom"
                                label="Symptômes soulagés"
                                emptyLabel="Aucun symptôme trouvé. Ajoutez-en un ci-dessous."
                            />
                        )
                    )}

                    {/* ── Step 4: Image ── */}
                    {step === 4 && (
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs font-bold uppercase text-muted-foreground mb-1">Image du produit</p>
                                <p className="text-[10px] text-muted-foreground italic mb-3">
                                    💡 Uploadez une photo claire du produit. Elle sera automatiquement compressée. Si vous passez cette étape, une image par défaut sera utilisée.
                                </p>
                                {form.image && (
                                    <div className="mb-3 w-48 aspect-square rounded-xl overflow-hidden border bg-muted">
                                        <img src={imgSrc(form.image, "")} alt="Aperçu" className="w-full h-full object-cover" />
                                    </div>
                                )}
                                <ImageUploader
                                    defaultImage={form.image}
                                    onUploadSuccess={url => set("image", url)}
                                />
                            </div>
                        </div>
                    )}

                    {/* ── Step 5: Review ── */}
                    {step === 5 && (
                        <div className="space-y-5">
                            <p className="text-xs text-muted-foreground">Vérifiez les informations avant d'enregistrer. Vous pouvez revenir en arrière si nécessaire.</p>

                            <div className="rounded-xl border overflow-hidden">
                                <div className="bg-muted/40 p-4 flex gap-4">
                                    {form.image && (
                                        <div className="w-20 h-20 rounded-lg overflow-hidden border flex-shrink-0">
                                            <img src={imgSrc(form.image, "https://placehold.co/80x80?text=ITNA")} alt="Produit" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <div className="flex items-start gap-2 flex-wrap">
                                            <Badge variant="outline" className={form.type === "kit" ? "border-orange-300 text-orange-700" : "border-green-300 text-green-700"}>
                                                {form.type === "kit" ? "📦 Kit" : "🌿 Produit"}
                                            </Badge>
                                            <Badge variant="outline">{form.category}</Badge>
                                        </div>
                                        <p className="font-bold mt-1">{form.name || <span className="text-muted-foreground italic">Nom manquant</span>}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-primary font-bold text-sm">{Number(form.price).toLocaleString("fr-FR")} Fcfa</span>
                                            {form.old_price !== "" && <span className="text-xs text-muted-foreground line-through">{Number(form.old_price).toLocaleString("fr-FR")}</span>}
                                        </div>
                                        <div className="flex gap-0.5 mt-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-3 h-3 ${i < Math.round(form.rating) ? "fill-accent text-accent" : "fill-muted text-muted"}`} />
                                            ))}
                                            <span className="text-xs text-muted-foreground ml-1">({form.reviews} avis)</span>
                                        </div>
                                    </div>
                                </div>

                                {form.description && (
                                    <div className="p-4 border-t">
                                        <p className="text-xs text-muted-foreground font-semibold uppercase mb-1">Description</p>
                                        <p className="text-sm">{form.description}</p>
                                    </div>
                                )}

                                <div className="p-4 border-t grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase mb-2 flex items-center gap-1">
                                            <Leaf className="w-3 h-3" />Ingrédients ({form.ingredients.length})
                                        </p>
                                        <div className="flex flex-wrap gap-1">
                                            {form.ingredients.length === 0
                                                ? <span className="text-xs text-muted-foreground italic">Aucun sélectionné</span>
                                                : form.ingredients.map(i => (
                                                    <span key={i} className="text-[10px] bg-secondary text-primary px-2 py-0.5 rounded-full">{i}</span>
                                                ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase mb-2 flex items-center gap-1">
                                            <Tag className="w-3 h-3" />Symptômes ({form.symptoms.length})
                                        </p>
                                        <div className="flex flex-wrap gap-1">
                                            {form.symptoms.length === 0
                                                ? <span className="text-xs text-muted-foreground italic">Aucun sélectionné</span>
                                                : form.symptoms.map(s => (
                                                    <span key={s} className="text-[10px] bg-accent/15 text-accent px-2 py-0.5 rounded-full">{s}</span>
                                                ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {!form.name.trim() && (
                                <p className="text-xs text-red-500 font-medium">⚠️ Le nom du produit est obligatoire.</p>
                            )}
                            {(!form.price || Number(form.price) <= 0) && (
                                <p className="text-xs text-red-500 font-medium">⚠️ Le prix doit être supérieur à 0.</p>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer navigation */}
                <div className="px-6 py-4 border-t flex-shrink-0 flex items-center justify-between bg-muted/20">
                    <Button variant="ghost" onClick={() => step > 1 ? setStep(s => s - 1) : onClose()} className="gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        {step === 1 ? "Annuler" : "Retour"}
                    </Button>

                    <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Étape {step} / {STEPS.length}</span>
                        {step < STEPS.length ? (
                            <Button onClick={() => setStep(s => s + 1)} disabled={!canProceed()} className="gap-2">
                                Suivant <ArrowRight className="w-4 h-4" />
                            </Button>
                        ) : (
                            <Button onClick={save} disabled={saving || !form.name.trim() || !form.price} className="gap-2 px-8" size="lg">
                                {saving ? <><Loader2 className="w-4 h-4 animate-spin" />Sauvegarde…</> : <><Save className="w-4 h-4" />{mode === "create" ? "Créer le produit" : "Enregistrer"}</>}
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
