"use client";

import { useState, useEffect, memo } from "react";
import { useRouter } from "next/navigation";
import {
    Globe, ShoppingBag, Package, LogOut, ChevronDown, Save, Tag,
    Loader2, ExternalLink, Clock, CheckCircle2, Truck,
    XCircle, Phone, Mail, MapPin, RefreshCw, X, ChevronRight, Plus,
    PanelLeftOpen, PanelLeftClose, Pencil, Star, MessageSquare, Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { imgSrc } from "@/lib/utils";
import { ImageUploader } from "@/components/admin/image-uploader";
import { ProductModal } from "@/components/admin/product-modal";
import { TagsManager } from "@/components/admin/tags-manager";

// ─── types ──────────────────────────────────────────────────────────
interface ConfigItem { key: string; value: string; label: string; section: string; }
interface Order {
    id: string; customer_name: string; customer_email: string;
    customer_phone: string; total: number; status: string;
    notes: string; address: string; created_at: string;
    items: { name: string; quantity: number; price: number }[];
}
interface ContactMessage {
    id: string; message: string; status: string;
    phone?: string; created_at: string;
}
interface Product {
    id: string; type: string; name: string; category: string;
    price: number; old_price: number | null; rating: number; reviews: number;
    image: string; description: string;
    ingredients: string[]; symptoms: string[];
}

// ─── Section metadata ────────────────────────────────────────────────
const SECTION_META: Record<string, { icon: string; label: string; help: string }> = {
    header: { icon: "📌", label: "En-tête", help: "Téléphone et lien Facebook visibles tout en haut." },
    hero: { icon: "🏠", label: "Page d'accueil", help: "Grand titre, sous-titre, bouton et image principale." },
    banner: { icon: "📢", label: "Bandeau défilant", help: "Texte promotionnel qui défile en haut. Idéal pour les offres." },
    produits: { icon: "🛒", label: "Section produits", help: "Titres des sections de la boutique." },
    protocole: { icon: "🌿", label: "Section protocole", help: "Textes de la section 'Protocole de bien-être'." },
    contact: { icon: "💬", label: "Section contact", help: "Textes du formulaire de contact." },
    colon: { icon: "🩺", label: "Colon Propre", help: "Informations de la page spéciale de ce produit." },
    trust: { icon: "✅", label: "Arguments de confiance", help: "3 badges qui rassurent vos visiteurs." },
    colors: { icon: "🎨", label: "Couleurs", help: "Codes couleurs #XXXXXX. Ne modifiez que si vous êtes sûr." },
    footer: { icon: "📞", label: "Pied de page", help: "Coordonnées, slogan et liens tout en bas." },
};

const STATUS: Record<string, { label: string; bg: string; icon: React.ReactNode }> = {
    pending: { label: "En attente", bg: "text-yellow-700 bg-yellow-50 border-yellow-200", icon: <Clock className="w-3 h-3" /> },
    processing: { label: "En cours", bg: "text-blue-700 bg-blue-50 border-blue-200", icon: <Package className="w-3 h-3" /> },
    shipped: { label: "Expédié", bg: "text-purple-700 bg-purple-50 border-purple-200", icon: <Truck className="w-3 h-3" /> },
    delivered: { label: "Livré", bg: "text-green-700 bg-green-50 border-green-200", icon: <CheckCircle2 className="w-3 h-3" /> },
    cancelled: { label: "Annulé", bg: "text-red-700 bg-red-50 border-red-200", icon: <XCircle className="w-3 h-3" /> },
};

// SECTION ORDER
const SECTION_ORDER = ["header", "hero", "banner", "produits", "colon", "protocole", "contact", "trust", "colors", "footer"];

// ─── Memoized iframe — never re-renders unless key changes ───────────
const StableIframe = memo(function StableIframe({ previewKey }: { previewKey: number }) {
    return (
        <div className="flex-1 rounded-xl border-2 border-border overflow-hidden shadow-inner bg-background">
            <iframe key={previewKey} src="/" className="w-full h-full" title="Aperçu du site" />
        </div>
    );
});

// ─── Main ────────────────────────────────────────────────────────────
export default function AdminDashboard() {
    const router = useRouter();
    const [tab, setTab] = useState<"site" | "produits" | "tags" | "commandes" | "messages">("site");
    const [sidebarExpanded, setSidebarExpanded] = useState(false);

    // site config
    const [configs, setConfigs] = useState<ConfigItem[]>([]);
    const [configLoading, setConfigLoading] = useState(true);
    const [openSection, setOpenSection] = useState<string | null>("header");
    const [saving, setSaving] = useState<Record<string, boolean>>({});
    const [drafts, setDrafts] = useState<Record<string, string>>({});
    const [previewKey, setPreviewKey] = useState(0); // only changes on manual refresh

    // products
    const [products, setProducts] = useState<Product[]>([]);
    const [productsLoading, setProductsLoading] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [savingProduct, setSavingProduct] = useState(false);
    const [productSubTab, setProductSubTab] = useState<"produits" | "kits">("produits");
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);

    // orders
    const [orders, setOrders] = useState<Order[]>([]);
    const [ordersLoading, setOrdersLoading] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [updatingStatus, setUpdatingStatus] = useState(false);

    // messages
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [messagesLoading, setMessagesLoading] = useState(false);
    const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

    useEffect(() => { loadConfigs(); }, []);
    useEffect(() => { if (tab === "commandes") loadOrders(); }, [tab]);
    useEffect(() => { if (tab === "produits") loadProducts(); }, [tab]);
    useEffect(() => { if (tab === "messages") loadMessages(); }, [tab]);

    async function loadConfigs() {
        try {
            const res = await fetch("/api/admin/site-config");
            const data = await res.json();
            setConfigs(Array.isArray(data) ? data : []);
        } catch { toast.error("Erreur de chargement"); }
        finally { setConfigLoading(false); }
    }

    async function loadOrders() {
        setOrdersLoading(true);
        try {
            const res = await fetch("/api/admin/orders");
            const data = await res.json();
            setOrders(Array.isArray(data) ? data : []);
        } catch { toast.error("Erreur de chargement des commandes"); }
        finally { setOrdersLoading(false); }
    }

    async function loadMessages() {
        setMessagesLoading(true);
        try {
            const res = await fetch("/api/admin/messages");
            const data = await res.json();
            setMessages(Array.isArray(data) ? data : []);
        } catch { toast.error("Erreur de chargement des messages"); }
        finally { setMessagesLoading(false); }
    }

    async function loadProducts() {
        setProductsLoading(true);
        try {
            const res = await fetch("/api/admin/products");
            const data = await res.json();
            setProducts(Array.isArray(data) ? data : []);
        } catch { toast.error("Erreur de chargement des produits"); }
        finally { setProductsLoading(false); }
    }

    function onChange(key: string, val: string) {
        setDrafts(prev => ({ ...prev, [key]: val }));
    }

    async function saveConfig(key: string) {
        const cfg = configs.find(c => c.key === key);
        if (!cfg) return;
        const value = drafts[key] !== undefined ? drafts[key] : cfg.value;
        setSaving(p => ({ ...p, [key]: true }));
        try {
            const res = await fetch("/api/admin/site-config", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ key, value }),
            });
            if (!res.ok) throw new Error();
            setConfigs(prev => prev.map(c => c.key === key ? { ...c, value } : c));
            setDrafts(prev => { const next = { ...prev }; delete next[key]; return next; });
            toast.success("✅ Enregistré !");
        } catch { toast.error("Erreur de sauvegarde"); }
        finally { setSaving(p => ({ ...p, [key]: false })); }
    }

    async function saveProduct() {
        if (!editingProduct) return;
        setSavingProduct(true);
        try {
            const res = await fetch("/api/admin/products", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: editingProduct.id,
                    name: editingProduct.name,
                    category: editingProduct.category,
                    price: editingProduct.price,
                    old_price: editingProduct.old_price,
                    description: editingProduct.description,
                    image: editingProduct.image,
                }),
            });
            if (!res.ok) throw new Error();
            setProducts(prev => prev.map(p => p.id === editingProduct.id ? editingProduct : p));
            toast.success("✅ Produit mis à jour !");
        } catch { toast.error("Erreur lors de la sauvegarde du produit"); }
        finally { setSavingProduct(false); }
    }

    async function updateStatus(id: string, status: string) {
        setUpdatingStatus(true);
        try {
            const res = await fetch("/api/admin/orders", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status }),
            });
            if (!res.ok) throw new Error();
            setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
            setSelectedOrder(prev => prev ? { ...prev, status } : null);
            toast.success("Statut mis à jour");
        } catch { toast.error("Erreur de mise à jour"); }
        finally { setUpdatingStatus(false); }
    }

    async function updateMessageStatus(id: string, status: string) {
        try {
            const res = await fetch("/api/admin/messages", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status }),
            });
            if (!res.ok) throw new Error();
            setMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
            setSelectedMessage(prev => prev ? { ...prev, status } : null);
        } catch { toast.error("Erreur"); }
    }
    
    async function deleteOrder(id: string) {
        if (!confirm("Supprimer cette commande définitivement ?")) return;
        try {
            const res = await fetch("/api/admin/orders", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });
            if (!res.ok) throw new Error();
            setOrders(prev => prev.filter(o => o.id !== id));
            setSelectedOrder(null);
            toast.success("Commande supprimée");
        } catch { toast.error("Erreur de suppression"); }
    }

    async function deleteMessage(id: string) {
        if (!confirm("Supprimer ce message définitivement ?")) return;
        try {
            const res = await fetch("/api/admin/messages", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });
            if (!res.ok) throw new Error();
            setMessages(prev => prev.filter(m => m.id !== id));
            setSelectedMessage(null);
            toast.success("Message supprimé");
        } catch { toast.error("Erreur de suppression"); }
    }

    const pendingCount = orders.filter(o => o.status === "pending").length;
    const unreadMsgCount = messages.filter(m => m.status === "unread").length;
    const sections = configs.reduce((acc, c) => {
        if (!acc[c.section]) acc[c.section] = [];
        acc[c.section].push(c);
        return acc;
    }, {} as Record<string, ConfigItem[]>);

    const sortedSections = SECTION_ORDER
        .filter(k => sections[k])
        .map(k => [k, sections[k]] as [string, ConfigItem[]]);

    function renderField(item: ConfigItem) {
        const isColor = item.section === "colors";
        const isImage = (item.key.includes("image") && !item.key.includes("instagram") && !item.key.includes("url") && item.section !== "footer") || item.key === "hero_image";
        const draftVal = drafts[item.key];
        const displayValue = draftVal !== undefined ? draftVal : (item.value || "");
        const isLong = displayValue.length > 80;

        if (isColor) return (
            <div className="flex items-center gap-2">
                {/* swatch shows the SAVED value — only updates after clicking Enregistrer */}
                <div className="w-7 h-7 rounded border flex-shrink-0" style={{ backgroundColor: item.value }} />
                <Input value={displayValue} onChange={e => onChange(item.key, e.target.value)} className="flex-1 font-mono text-xs h-7 px-2" />
            </div>
        );
        if (isImage) return (
            <ImageUploader defaultImage={item.value} onUploadSuccess={url => onChange(item.key, url)} />
        );
        if (isLong) return (
            <Textarea value={displayValue} rows={2} onChange={e => onChange(item.key, e.target.value)} className="text-xs" />
        );
        return <Input value={displayValue} onChange={e => onChange(item.key, e.target.value)} className="text-xs h-7 px-2" />;
    }

    // sidebar nav items
    const NAV_ITEMS = [
        { id: "site" as const, icon: Globe, label: "Site", badge: 0 },
        { id: "produits" as const, icon: Package, label: "Produits", badge: 0 },
        { id: "tags" as const, icon: Tag, label: "Tags", badge: 0 },
        { id: "commandes" as const, icon: ShoppingBag, label: "Commandes", badge: pendingCount },
        { id: "messages" as const, icon: MessageSquare, label: "Messages", badge: unreadMsgCount },
    ];

    // ─── Sidebar ──────────────────────────────────────────────────────
    const Sidebar = () => (
        <aside className={`
      flex-shrink-0 flex flex-col bg-[#0f172a] text-white transition-all duration-300 overflow-hidden
      ${sidebarExpanded ? "w-52" : "w-14"}
    `}>
            <div className={`flex items-center border-b border-white/10 h-14 ${sidebarExpanded ? "px-4 gap-3" : "justify-center"}`}>
                <img src="/the.png" alt="Planète des Thés" className="w-7 h-7 flex-shrink-0 object-contain" />
                {sidebarExpanded && <span className="font-bold text-sm truncate">Planète des Thés</span>}
            </div>

            <nav className="flex-1 p-2 space-y-1">
                {NAV_ITEMS.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setTab(item.id)}
                        title={item.label}
                        className={`relative w-full flex items-center rounded-lg text-xs font-medium transition-all
              ${sidebarExpanded ? "gap-2.5 px-3 py-2.5" : "justify-center p-2.5"}
              ${tab === item.id ? "bg-white/15 text-white" : "text-white/50 hover:text-white hover:bg-white/8"}`}
                    >
                        <item.icon className="w-4 h-4 flex-shrink-0" />
                        {sidebarExpanded && <span className="truncate">{item.label}</span>}
                        {item.badge > 0 && (
                            <span className={`bg-orange-500 text-white text-[9px] font-bold rounded-full px-1.5 py-px ${sidebarExpanded ? "ml-auto" : "absolute -top-0.5 -right-0.5"}`}>
                                {item.badge}
                            </span>
                        )}
                    </button>
                ))}
            </nav>

            <div className={`p-2 border-t border-white/10 flex ${sidebarExpanded ? "justify-between" : "justify-center"}`}>
                <button onClick={() => setSidebarExpanded(!sidebarExpanded)} title={sidebarExpanded ? "Réduire" : "Agrandir"}
                    className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all">
                    {sidebarExpanded ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
                </button>
                {sidebarExpanded && (
                    <button onClick={() => { sessionStorage.removeItem("pdt_admin_auth"); router.push("/jack-admin/login"); }}
                        className="p-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all" title="Déconnexion">
                        <LogOut className="w-4 h-4" />
                    </button>
                )}
            </div>
        </aside>
    );

    // ─── Site Editor ──────────────────────────────────────────────────
    const SiteEditor = () => (
        <div className="flex h-full gap-4 overflow-hidden">
            {/* Edit panels */}
            <div className="w-72 flex-shrink-0 overflow-y-auto space-y-1.5 pr-1">
                {configLoading ? (
                    <div className="flex items-center gap-2 text-muted-foreground text-xs py-8">
                        <Loader2 className="w-4 h-4 animate-spin" /> Chargement…
                    </div>
                ) : sortedSections.map(([section, items]) => {
                    const meta = SECTION_META[section] || { icon: "⚙️", label: section, help: "" };
                    const isOpen = openSection === section;
                    return (
                        <div key={section} className="bg-card border rounded-lg overflow-hidden">
                            <button onClick={() => setOpenSection(isOpen ? null : section)}
                                className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-muted/60 transition-colors">
                                <span className="text-sm">{meta.icon}</span>
                                <span className="text-xs font-semibold flex-1 truncate">{meta.label}</span>
                                <ChevronDown className={`w-3 h-3 text-muted-foreground transition-transform flex-shrink-0 ${isOpen ? "rotate-180" : ""}`} />
                            </button>

                            {isOpen && (
                                <div className="border-t px-3 py-2.5 space-y-3">
                                    <p className="text-[10px] text-muted-foreground bg-muted/50 rounded px-2 py-1.5">
                                        💡 {meta.help}
                                    </p>
                                    {items.map(item => {
                                        const hasChange = drafts[item.key] !== undefined;
                                        return (
                                        <div key={item.key}>
                                            <p className="text-[11px] font-semibold mb-1 text-foreground/80 flex items-center gap-1">
                                                {item.label}
                                                {hasChange && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" title="Modification non sauvegardée" />}
                                            </p>
                                            {renderField(item)}
                                            <Button size="sm" onClick={() => saveConfig(item.key)} disabled={saving[item.key]}
                                                className={`mt-1.5 h-6 text-[10px] px-2 w-full ${hasChange ? "ring-1 ring-amber-400" : ""}`}>
                                                {saving[item.key]
                                                    ? <><Loader2 className="w-2.5 h-2.5 mr-1 animate-spin" />Sauvegarde…</>
                                                    : <><Save className="w-2.5 h-2.5 mr-1" />Enregistrer</>}
                                            </Button>
                                        </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
                <a href="/" target="_blank" rel="noopener">
                    <Button variant="outline" size="sm" className="w-full mt-2 h-7 text-xs">
                        <ExternalLink className="w-3 h-3 mr-1.5" />Voir le site en direct
                    </Button>
                </a>
            </div>

            {/* Iframe preview — stable, only refreshes on button click */}
            <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex items-center gap-2 mb-2 flex-shrink-0">
                    <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <span className="text-[10px] text-muted-foreground bg-muted rounded px-2 py-0.5 flex-1 truncate">
                        Aperçu du site — actualisez après chaque sauvegarde
                    </span>
                    {/* Manual refresh button — only way to reload iframe */}
                    <Button variant="outline" size="sm" className="h-6 text-[10px] px-2 gap-1"
                        onClick={() => setPreviewKey(k => k + 1)}>
                        <RefreshCw className="w-3 h-3" />Actualiser
                    </Button>
                    <a href="/" target="_blank" rel="noopener">
                        <Button variant="ghost" size="icon" className="w-6 h-6">
                            <ExternalLink className="w-3 h-3" />
                        </Button>
                    </a>
                </div>
                <StableIframe previewKey={previewKey} />
            </div>
        </div>
    );

    // ─── Products Panel ───────────────────────────────────────────────
    const productList = productSubTab === "produits"
        ? products.filter(p => p.type !== "kit")
        : products.filter(p => p.type === "kit");

    const ProductsPanel = () => (
        <div className="h-full overflow-y-auto">
            {/* Subtabs */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1 bg-muted p-0.5 rounded-lg">
                    {(["produits", "kits"] as const).map(t => (
                        <button key={t} onClick={() => setProductSubTab(t)}
                            className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all capitalize
                ${productSubTab === t ? "bg-card shadow text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                            {t === "produits" ? `🌿 Produits (${products.filter(p => p.type !== "kit").length})` : `📦 Kits (${products.filter(p => p.type === "kit").length})`}
                        </button>
                    ))}
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={loadProducts} disabled={productsLoading} className="h-7 text-xs">
                        <RefreshCw className={`w-3 h-3 mr-1.5 ${productsLoading ? "animate-spin" : ""}`} />Actualiser
                    </Button>
                    <Button size="sm" onClick={() => setCreateModalOpen(true)} className="h-7 text-xs gap-1.5">
                        <Plus className="w-3 h-3" />Nouveau produit
                    </Button>
                </div>
            </div>

            {productsLoading ? (
                <div className="flex items-center gap-2 text-xs text-muted-foreground py-10">
                    <Loader2 className="w-4 h-4 animate-spin" />Chargement…
                </div>
            ) : productList.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                    <Package className="w-10 h-10 mx-auto mb-3 opacity-20" />
                    <p className="text-sm font-medium">Aucun élément trouvé</p>
                    <p className="text-xs mt-1">Vérifiez que la table itna_products est remplie.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3">
                    {productList.map(product => (
                        <button key={product.id} onClick={() => { setEditingProduct({ ...product }); setEditModalOpen(true); }}
                            className="group text-left bg-card border rounded-xl overflow-hidden hover:shadow-md hover:border-primary/40 transition-all">
                            <div className="relative aspect-square bg-muted overflow-hidden">
                                <img src={imgSrc(product.image, "")} alt={product.name}
                                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                    onError={e => { (e.target as HTMLImageElement).src = "https://placehold.co/200x200?text=PDT"; }} />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                    <span className="opacity-0 group-hover:opacity-100 bg-card text-xs font-bold px-3 py-1 rounded-full shadow transition-opacity flex items-center gap-1">
                                        <Pencil className="w-3 h-3" />Modifier
                                    </span>
                                </div>
                            </div>
                            <div className="p-2.5">
                                <p className="text-xs font-semibold leading-tight line-clamp-1">{product.name}</p>
                                <p className="text-[10px] text-muted-foreground">{product.category}</p>
                                <p className="text-xs font-bold text-primary mt-1">{product.price.toLocaleString("fr-FR")} Fcfa</p>
                            </div>
                        </button>
                    ))}
                </div>
            )}

            {/* CREATE modal */}
            <ProductModal open={createModalOpen} onClose={() => setCreateModalOpen(false)} onSaved={loadProducts} mode="create" />

            {/* EDIT modal */}
            {editingProduct && (
                <ProductModal
                    open={editModalOpen}
                    onClose={() => { setEditModalOpen(false); setEditingProduct(null); }}
                    onSaved={loadProducts}
                    mode="edit"
                    initialData={{
                        id: editingProduct.id,
                        type: editingProduct.type as "product" | "kit",
                        name: editingProduct.name,
                        category: editingProduct.category,
                        price: editingProduct.price,
                        old_price: editingProduct.old_price ?? "",
                        description: editingProduct.description,
                        image: editingProduct.image,
                        ingredients: editingProduct.ingredients ?? [],
                        symptoms: editingProduct.symptoms ?? [],
                        rating: editingProduct.rating,
                        reviews: editingProduct.reviews,
                    }}
                />
            )}
        </div>
    );
    // ─── Orders Panel ─────────────────────────────────────────────────
    const OrdersPanel = () => (
        <div className="flex gap-5 h-full overflow-hidden">
            <div className={`flex-1 overflow-y-auto ${selectedOrder ? "hidden lg:block" : ""}`}>
                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-semibold text-muted-foreground">{orders.length} commande{orders.length !== 1 ? "s" : ""}</p>
                    <Button variant="outline" size="sm" onClick={loadOrders} disabled={ordersLoading} className="h-7 text-xs">
                        <RefreshCw className={`w-3 h-3 mr-1.5 ${ordersLoading ? "animate-spin" : ""}`} />Actualiser
                    </Button>
                </div>
                {ordersLoading ? (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground py-10">
                        <Loader2 className="w-4 h-4 animate-spin" />Chargement…
                    </div>
                ) : orders.length === 0 ? (
                    <div className="text-center py-20 text-muted-foreground">
                        <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-20" />
                        <p className="text-sm font-medium">Aucune commande pour le moment</p>
                    </div>
                ) : (
                    <div className="border rounded-xl overflow-hidden shadow-sm">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="bg-muted text-muted-foreground uppercase text-[10px] font-semibold">
                                    <th className="text-left px-4 py-2.5">Client</th>
                                    <th className="text-left px-4 py-2.5 hidden sm:table-cell">Date</th>
                                    <th className="text-left px-4 py-2.5">Total</th>
                                    <th className="text-left px-4 py-2.5">Statut</th>
                                    <th className="px-4 py-2.5 w-8"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {orders.map(order => {
                                    const st = STATUS[order.status] || STATUS.pending;
                                    return (
                                        <tr key={order.id} onClick={() => setSelectedOrder(order)}
                                            className={`hover:bg-muted/50 cursor-pointer transition-colors ${selectedOrder?.id === order.id ? "bg-primary/5" : ""}`}>
                                            <td className="px-4 py-2.5 font-semibold">{order.customer_name}</td>
                                            <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">
                                                {new Date(order.created_at).toLocaleDateString("fr-FR")}
                                            </td>
                                            <td className="px-4 py-2.5 font-semibold">{order.total.toLocaleString("fr-FR")} Fcfa</td>
                                            <td className="px-4 py-2.5">
                                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${st.bg}`}>
                                                    {st.icon}{st.label}
                                                </span>
                                            </td>
                                            <td className="px-4 py-2.5 text-muted-foreground"><ChevronRight className="w-3.5 h-3.5" /></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {selectedOrder && (
                <div className="w-72 flex-shrink-0 overflow-y-auto border rounded-xl shadow-sm p-4 space-y-4 bg-card">
                    <div className="flex items-center justify-between">
                        <p className="font-semibold text-sm">Détail commande</p>
                        <button onClick={() => setSelectedOrder(null)} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
                    </div>
                    <div className="space-y-1.5 text-xs">
                        {[{ icon: Phone, val: selectedOrder.customer_phone }, { icon: Mail, val: selectedOrder.customer_email }, { icon: MapPin, val: selectedOrder.address }]
                            .map(({ icon: Icon, val }, i) => (
                                <div key={i} className="flex items-start gap-2 text-muted-foreground">
                                    <Icon className="w-3 h-3 mt-0.5 flex-shrink-0" />{val || "—"}
                                </div>
                            ))}
                    </div>
                    <div>
                        <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1.5">Articles</p>
                        <div className="space-y-1">
                            {(Array.isArray(selectedOrder.items) ? selectedOrder.items : []).map((it, i) => (
                                <div key={i} className="flex justify-between text-xs">
                                    <span>{it.name} ×{it.quantity}</span>
                                    <span className="font-semibold">{(it.price * it.quantity).toLocaleString("fr-FR")} Fcfa</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t mt-2 pt-2 flex justify-between text-xs font-bold">
                            <span>Total</span><span>{selectedOrder.total.toLocaleString("fr-FR")} Fcfa</span>
                        </div>
                    </div>
                    {selectedOrder.notes && (
                        <div>
                            <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Note client</p>
                            <p className="text-xs bg-muted rounded-lg p-2">{selectedOrder.notes}</p>
                        </div>
                    )}
                    <div>
                        <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Changer le statut</p>
                        <p className="text-[9px] text-muted-foreground italic mb-2">Sélectionnez selon l'avancement. Le changement est immédiat.</p>
                        <div className="grid grid-cols-2 gap-1">
                            {Object.entries(STATUS).map(([key, val]) => (
                                <button key={key} disabled={updatingStatus || selectedOrder.status === key}
                                    onClick={() => updateStatus(selectedOrder.id, key)}
                                    className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10px] font-semibold border transition-all
                    ${selectedOrder.status === key ? `${val.bg} ring-1 ring-current` : "border-border text-muted-foreground hover:border-primary hover:text-primary"}
                    disabled:opacity-50 disabled:cursor-not-allowed`}>
                                    {val.icon}{val.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-4 border-t">
                        <Button variant="ghost" size="sm" className="w-full text-xs text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20" 
                            onClick={() => deleteOrder(selectedOrder.id)}>
                            <Trash2 className="w-3.5 h-3.5 mr-2" />
                            Supprimer la commande
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );

    // ─── Messages Panel ───────────────────────────────────────────────
    const MessagesPanel = () => (
        <div className="flex gap-5 h-full overflow-hidden">
            <div className={`flex-1 overflow-y-auto ${selectedMessage ? "hidden lg:block" : ""}`}>
                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-semibold text-muted-foreground">{messages.length} message{messages.length !== 1 ? "s" : ""}</p>
                    <Button variant="outline" size="sm" onClick={loadMessages} disabled={messagesLoading} className="h-7 text-xs">
                        <RefreshCw className={`w-3 h-3 mr-1.5 ${messagesLoading ? "animate-spin" : ""}`} />Actualiser
                    </Button>
                </div>
                {messagesLoading ? (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground py-10">
                        <Loader2 className="w-4 h-4 animate-spin" />Chargement…
                    </div>
                ) : messages.length === 0 ? (
                    <div className="text-center py-20 text-muted-foreground">
                        <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-20" />
                        <p className="text-sm font-medium">Aucun message</p>
                    </div>
                ) : (
                    <div className="border rounded-xl overflow-hidden shadow-sm">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="bg-muted text-muted-foreground uppercase text-[10px] font-semibold">
                                    <th className="text-left px-4 py-2.5">Date</th>
                                    <th className="text-left px-4 py-2.5">Extrait</th>
                                    <th className="text-left px-4 py-2.5">Statut</th>
                                    <th className="px-4 py-2.5 w-8"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {messages.map(msg => (
                                    <tr key={msg.id} onClick={() => { setSelectedMessage(msg); if (msg.status === "unread") updateMessageStatus(msg.id, "read"); }}
                                        className={`hover:bg-muted/50 cursor-pointer transition-colors ${selectedMessage?.id === msg.id ? "bg-primary/5" : ""} ${msg.status === "unread" ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                                        <td className="px-4 py-2.5 whitespace-nowrap">
                                            {new Date(msg.created_at).toLocaleDateString("fr-FR")}
                                        </td>
                                        <td className="px-4 py-2.5 max-w-[200px] truncate">{msg.message}</td>
                                        <td className="px-4 py-2.5">
                                            {msg.status === "unread" ? <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-[10px]">Non lu</span> :
                                                msg.status === "read" ? <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-[10px]">Lu</span> :
                                                    <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full text-[10px]">Archivé</span>}
                                        </td>
                                        <td className="px-4 py-2.5"><ChevronRight className="w-3.5 h-3.5 opacity-50" /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
            {selectedMessage && (
                <div className="w-80 flex-shrink-0 overflow-y-auto border rounded-xl shadow-sm p-4 space-y-4 bg-card">
                    <div className="flex items-center justify-between border-b pb-3">
                        <p className="font-semibold text-sm">Contenu du message</p>
                        <button onClick={() => setSelectedMessage(null)} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
                    </div>
                    <div className="text-xs text-muted-foreground flex justify-between items-center border-b pb-2">
                        <p>Reçu le : {new Date(selectedMessage.created_at).toLocaleString("fr-FR")}</p>
                        {selectedMessage.phone && (
                            <p className="font-semibold text-primary">📞 {selectedMessage.phone}</p>
                        )}
                    </div>
                    <div className="bg-muted p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap">
                        {selectedMessage.message}
                    </div>
                    {selectedMessage.status !== "archived" && (
                        <div className="pt-4 border-t">
                            <Button variant="outline" size="sm" className="w-full text-xs" onClick={() => updateMessageStatus(selectedMessage.id, "archived")}>
                                Archiver le message
                            </Button>
                        </div>
                    )}
                    <div className="pt-2">
                        <Button variant="ghost" size="sm" className="w-full text-xs text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20" 
                            onClick={() => deleteMessage(selectedMessage.id)}>
                            <Trash2 className="w-3.5 h-3.5 mr-2" />
                            Supprimer le message
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );

    // ─── Render ───────────────────────────────────────────────────────
    return (
        <div className="flex h-screen bg-background overflow-hidden">
            {Sidebar()}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="flex-shrink-0 h-14 flex items-center justify-between px-4 bg-card border-b">
                    <div>
                        <p className="font-semibold text-sm leading-none flex items-center gap-2">
                            {tab === "site" ? "🌐 Éditeur du site" :
                                tab === "produits" ? "📦 Produits" :
                                    tab === "tags" ? "🏷️ Tags" :
                                        tab === "messages" ? "💬 Messages" :
                                            "🛍️ Commandes"}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                            {tab === "site" ? "Modifiez les textes et images de votre site." :
                                tab === "produits" ? "Modifiez ou ajoutez des produits." :
                                    tab === "tags" ? "Gérez les ingrédients et symptômes." :
                                        tab === "messages" ? "Messages envoyés depuis la page d'accueil." :
                                            "Gérez les commandes."}
                        </p>
                    </div>
                    <a href="/" target="_blank" rel="noopener">
                        <Button variant="outline" size="sm" className="h-7 text-xs">
                            <ExternalLink className="w-3 h-3 mr-1.5" />Site en direct
                        </Button>
                    </a>
                </header>
                <main className="flex-1 p-4 overflow-hidden">
                    {tab === "site" && SiteEditor()}
                    {tab === "produits" && ProductsPanel()}
                    {tab === "tags" && <TagsManager />}
                    {tab === "commandes" && OrdersPanel()}
                    {tab === "messages" && MessagesPanel()}
                </main>
            </div>
        </div>
    );
}
