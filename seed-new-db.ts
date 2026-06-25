/**
 * seed-new-db.ts
 * Populates the new Supabase DB (tvhqldvmmbslrcbcwhhs) with all app text data.
 * Images are intentionally left empty — re-upload them via the admin panel.
 *
 * Run:  npx ts-node --skip-project seed-new-db.ts
 * Or:   npx tsx seed-new-db.ts
 */

const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
    'https://tvhqldvmmbslrcbcwhhs.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR2aHFsZHZtbWJzbHJjYmN3aGhzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzU1Mzc0OSwiZXhwIjoyMDkzMTI5NzQ5fQ.2UjZGuwGujret0Jw3Oy8AivsT0XaD2sOKyNCQNwd5Ik'
);

// ─── SITE CONFIG ─────────────────────────────────────────────────────────────

const siteConfigRows = [
    // HEADER
    { key: 'header_phone',              value: '+2250708745727',                                                              label: 'Numéro de téléphone',            section: 'header' },
    { key: 'header_facebook_url',       value: 'https://facebook.com/itnaafrique',                                           label: 'Lien page Facebook',              section: 'header' },
    { key: 'header_facebook_label',     value: 'Facebook',                                                                    label: 'Texte lien Facebook',            section: 'header' },

    // HERO
    { key: 'hero_badge',                value: 'Achetez vos médicaments naturels africains en ligne',                         label: 'Badge (petit texte en haut)',     section: 'hero' },
    { key: 'hero_title',                value: 'Boutique de Soins naturels',                                                  label: 'Grand titre',                    section: 'hero' },
    { key: 'hero_subtitle',             value: 'Achetez directement vos remèdes et produits naturels africains. Livraison rapide, paiement sécurisé, qualité certifiée.', label: 'Sous-titre', section: 'hero' },
    { key: 'hero_cta',                  value: 'Accéder à la boutique',                                                       label: 'Bouton principal',               section: 'hero' },
    { key: 'hero_image',                value: '',                                                                            label: 'Image principale (optionnel)',   section: 'hero' },
    { key: 'hero_badge_concentration',  value: '98%',                                                                         label: 'Badge flottant: Concentration',  section: 'hero' },
    { key: 'hero_badge_ethical',        value: 'Éthique',                                                                     label: 'Badge flottant: Récolte',        section: 'hero' },
    { key: 'hero_badge_formula',        value: 'Brevetée',                                                                    label: 'Badge flottant: Formule',        section: 'hero' },

    // BANNER
    { key: 'banner_text',               value: '🌿 Livraison gratuite dès 50 000 Fcfa · 100% naturel · Origine Afrique 🌱', label: 'Texte du bandeau défilant',      section: 'banner' },
    { key: 'banner_bg',                 value: '#1B4332',                                                                     label: 'Couleur fond du bandeau',        section: 'banner' },

    // PRODUCTS SECTION
    { key: 'products_title_best',       value: 'Nos meilleurs produits',                                                      label: 'Titre "Meilleurs produits"',     section: 'produits' },
    { key: 'products_subtitle_best',    value: 'Les formules les plus populaires de notre gamme',                             label: 'Sous-titre "Meilleurs"',         section: 'produits' },
    { key: 'products_title_all',        value: 'Nos produits',                                                                label: 'Titre "Tous les produits"',      section: 'produits' },
    { key: 'products_subtitle_all',     value: 'Toute notre gamme de phytothérapie africaine',                                label: 'Sous-titre "Tous les produits"', section: 'produits' },
    { key: 'products_title_kits',       value: 'Nos kits',                                                                   label: 'Titre "Kits"',                   section: 'produits' },
    { key: 'products_subtitle_kits',    value: 'Des programmes complets pour des résultats ciblés',                           label: 'Sous-titre "Kits"',              section: 'produits' },
    { key: 'products_cta_all',          value: 'Voir tous les produits',                                                      label: 'Bouton "Voir tous"',             section: 'produits' },

    // SMART TRACKER / PROTOCOL
    { key: 'tracker_badge',             value: 'Protocole Personnalisé',                                                      label: 'Badge section Protocole',        section: 'protocole' },
    { key: 'tracker_title',             value: 'Votre Protocole de Bien-être',                                                label: 'Titre section Protocole',        section: 'protocole' },
    { key: 'tracker_subtitle',          value: 'Un accompagnement sur mesure, calibré sur votre rythme biologique',           label: 'Sous-titre Protocole',           section: 'protocole' },
    { key: 'tracker_results',           value: 'Résultats visibles dès la première semaine',                                  label: 'Texte résultats visibles',       section: 'protocole' },

    // CONTACT
    { key: 'contact_badge',             value: 'Envoyez un message à la plateforme',                                          label: 'Badge section Contact',          section: 'contact' },
    { key: 'contact_title',             value: "Besoin d'aide ou d'information ?",                                            label: 'Titre section Contact',          section: 'contact' },
    { key: 'contact_subtitle',          value: 'Posez votre question ou demande, notre équipe vous répondra rapidement pour faciliter votre achat ou suivi.', label: 'Sous-titre Contact', section: 'contact' },
    { key: 'contact_suggestion_1',      value: 'Demander un produit spécifique',                                              label: 'Suggestion 1',                   section: 'contact' },
    { key: 'contact_suggestion_2',      value: "Obtenir des conseils d'utilisation",                                         label: 'Suggestion 2',                   section: 'contact' },
    { key: 'contact_suggestion_3',      value: 'Suivi de commande ou livraison',                                              label: 'Suggestion 3',                   section: 'contact' },
    { key: 'contact_send_btn',          value: 'Envoyer',                                                                     label: 'Libellé du bouton Envoyer',      section: 'contact' },

    // TRUST BADGES
    { key: 'trust_1',                   value: 'Plantes africaines certifiées',                                               label: 'Badge confiance 1',              section: 'trust' },
    { key: 'trust_2',                   value: 'Remèdes naturels',                                                            label: 'Badge confiance 2',              section: 'trust' },
    { key: 'trust_3',                   value: 'Origine Afrique',                                                             label: 'Badge confiance 3',              section: 'trust' },

    // COLORS
    { key: 'color_primary',             value: '#1B4332',                                                                     label: 'Couleur principale (vert foncé)', section: 'colors' },
    { key: 'color_accent',              value: '#B79344',                                                                     label: 'Couleur accent (or)',             section: 'colors' },
    { key: 'color_secondary',           value: '#D8F3DC',                                                                     label: 'Couleur secondaire (vert clair)', section: 'colors' },
    { key: 'color_orange',              value: '#FF8C00',                                                                     label: 'Couleur orange (kits)',           section: 'colors' },

    // FOOTER
    { key: 'footer_tagline',            value: 'La sagesse africaine des plantes au service de votre santé et vitalité.',     label: 'Slogan pied de page',            section: 'footer' },
    { key: 'footer_delivery',           value: 'Livraison Gratuite dès 50 Fcfa',                                              label: 'Texte livraison gratuite',       section: 'footer' },
    { key: 'footer_payment',            value: 'Paiement Sécurisé',                                                          label: 'Texte paiement sécurisé',        section: 'footer' },
    { key: 'footer_certified',          value: 'Plantes africaines certifiées & remèdes naturels',                           label: 'Texte certification',            section: 'footer' },
    { key: 'footer_phone',              value: '+225 00 00 00 00',                                                            label: 'Téléphone affiché en bas',       section: 'footer' },
    { key: 'footer_email',              value: 'contact@itna.shop',                                                           label: 'Email affiché en bas',           section: 'footer' },
    { key: 'footer_address',            value: "Abidjan, Côte d'Ivoire",                                                     label: 'Adresse',                        section: 'footer' },
    { key: 'footer_instagram_url',      value: '#',                                                                           label: 'Lien Instagram',                 section: 'footer' },
    { key: 'footer_facebook_url',       value: 'https://facebook.com/itnaafrique',                                            label: 'Lien Facebook pied de page',     section: 'footer' },
    { key: 'footer_copyright',          value: '© 2026 Planète des Thés. Tous droits réservés.',                                         label: 'Copyright',                      section: 'footer' },

    // COLON PROPRE PAGE
    { key: 'colon_title',               value: 'Libérez votre corps des toxines accumulées.',                                 label: 'Titre principal',                section: 'colon' },
    { key: 'colon_desc',                value: 'Une solution 100% naturelle pour nettoyer votre colon en profondeur, éliminer les toxines accumulées et retrouver un ventre plat et une digestion légère en quelques jours seulement.', label: 'Description', section: 'colon' },
    { key: 'colon_price',               value: '15000',                                                                       label: 'Prix de vente (Fcfa)',            section: 'colon' },
    { key: 'colon_old_price',           value: '20000',                                                                       label: 'Ancien prix (Fcfa)',              section: 'colon' },
    { key: 'colon_symptoms',            value: 'Ballonnements, Constipation, Fatigue chronique, Prise de poids, Teint terne', label: 'Symptômes ciblés',               section: 'colon' },
    { key: 'colon_ingredients',         value: 'Sené, Romarin, Menthe poivrée, Badiange',                                     label: 'Ingrédients 100% naturels',      section: 'colon' },
    { key: 'colon_reviews_count',       value: '128',                                                                         label: "Nombre d'avis clients",          section: 'colon' },
    { key: 'colon_color_bg',            value: '#FFFFFF',                                                                     label: 'Couleur fond',                   section: 'colon' },
    { key: 'colon_color_text',          value: '#1F2937',                                                                     label: 'Couleur texte',                  section: 'colon' },
    { key: 'colon_blog_title1',         value: 'Pourquoi est-il crucial de nettoyer son côlon ?',                             label: 'Article 1 – Titre',              section: 'colon' },
    { key: 'colon_blog_text1',          value: 'Notre système digestif accumule avec le temps des toxines et des déchets. Ces résidus ralentissent le métabolisme, affectent notre humeur et baissent notre énergie globale.', label: 'Article 1 – Texte', section: 'colon' },
    { key: 'colon_blog_image1',         value: '',                                                                            label: 'Article 1 – Image',              section: 'colon' },
    { key: 'colon_blog_title2',         value: 'Retrouvez votre vitalité naturelle',                                          label: 'Article 2 – Titre',              section: 'colon' },
    { key: 'colon_blog_text2',          value: 'En éliminant ces toxines, vous relancez votre métabolisme. Vous ressentirez une légèreté instantanée, un ventre plat et une énergie décuplée au quotidien.', label: 'Article 2 – Texte', section: 'colon' },
    { key: 'colon_blog_image2',         value: '',                                                                            label: 'Article 2 – Image',              section: 'colon' },
    { key: 'colon_cards_title',         value: 'Les 3 bénéfices majeurs',                                                     label: 'Titre cartes bénéfices',         section: 'colon' },
    { key: 'colon_card1_title',         value: 'Digestion Légère',                                                            label: 'Carte 1 – Titre',                section: 'colon' },
    { key: 'colon_card1_text',          value: 'Fini les ballonnements et lourdeurs après le repas.',                         label: 'Carte 1 – Texte',                section: 'colon' },
    { key: 'colon_card2_title',         value: 'Ventre Plat',                                                                 label: 'Carte 2 – Titre',                section: 'colon' },
    { key: 'colon_card2_text',          value: "Débarrassez-vous de l'excès de gaz et affinez votre taille.",                label: 'Carte 2 – Texte',                section: 'colon' },
    { key: 'colon_card3_title',         value: "Regain d'Énergie",                                                           label: 'Carte 3 – Titre',                section: 'colon' },
    { key: 'colon_card3_text',          value: "Éliminez la fatigue chronique causée par l'intoxication du corps.",          label: 'Carte 3 – Texte',                section: 'colon' },
    { key: 'colon_testimonials_title',  value: 'Ce que disent nos clients',                                                   label: 'Titre témoignages',              section: 'colon' },
    { key: 'colon_test1_name',          value: 'Amina D.',                                                                    label: 'Témoignage 1 – Nom',             section: 'colon' },
    { key: 'colon_test1_text',          value: 'Incroyable effet en seulement 3 jours. Je me sens tellement plus légère !', label: 'Témoignage 1 – Texte',           section: 'colon' },
    { key: 'colon_test2_name',          value: 'Kouassi B.',                                                                  label: 'Témoignage 2 – Nom',             section: 'colon' },
    { key: 'colon_test2_text',          value: 'Mon teint a changé et ma digestion est redevenue normale. Merci beaucoup.',  label: 'Témoignage 2 – Texte',           section: 'colon' },
    { key: 'colon_test3_name',          value: 'Mariam S.',                                                                   label: 'Témoignage 3 – Nom',             section: 'colon' },
    { key: 'colon_test3_text',          value: 'Le meilleur produit naturel que j\'ai testé pour la constipation. Fini les douleurs.', label: 'Témoignage 3 – Texte', section: 'colon' },
];

// ─── PRODUCTS ─────────────────────────────────────────────────────────────────
// Images are left empty — re-upload via the admin panel after seeding.

const productRows = [
    // ── Best products (shown in carousel) ──
    {
        id: 1, type: 'product', name: 'Complexe Adaptogène', category: 'Stress',
        price: 45000, old_price: 55000, rating: 4.9, reviews: 128,
        image: '', natural_percent: 98,
        description: "Formule anti-stress à base d'ashwagandha et de rhodiole africaine.",
        ingredients: ['Ashwagandha', 'Rhodiole', 'Basilic sacré', 'Magnésium'],
        symptoms: ['Stress chronique', 'Fatigue mentale', 'Irritabilité', 'Manque de concentration'],
    },
    {
        id: 2, type: 'product', name: 'Immuno Shield+', category: 'Immunité',
        price: 39000, old_price: null, rating: 4.8, reviews: 94,
        image: '', natural_percent: 100,
        description: "Renforce les défenses naturelles grâce aux plantes immunostimulantes d'Afrique.",
        ingredients: ['Moringa', 'Gingembre', 'Curcuma', 'Baobab'],
        symptoms: ['Infections récurrentes', 'Faiblesse immunitaire', 'Rhumes fréquents'],
    },
    {
        id: 3, type: 'product', name: 'Nuit Sereine', category: 'Sommeil',
        price: 42000, old_price: 52000, rating: 5.0, reviews: 156,
        image: '', natural_percent: 95,
        description: 'Endormissement naturel et sommeil réparateur sans accoutumance.',
        ingredients: ['Valériane', 'Passiflore', 'Mélatonine végétale', 'Camomille'],
        symptoms: ['Insomnie', 'Réveils nocturnes', 'Anxiété du soir', 'Fatigue au réveil'],
    },
    {
        id: 4, type: 'product', name: 'Flora Balance', category: 'Digestion',
        price: 38000, old_price: null, rating: 4.7, reviews: 82,
        image: '', natural_percent: 100,
        description: 'Rééquilibre la flore intestinale avec des probiotiques naturels africains.',
        ingredients: ['Psyllium', 'Aloès vera', 'Fenouil', 'Gingembre'],
        symptoms: ['Ballonnements', 'Transit irrégulier', 'Inconforts digestifs'],
    },
    {
        id: 5, type: 'product', name: 'Cognitive Pro', category: 'Focus',
        price: 52000, old_price: 65000, rating: 4.9, reviews: 201,
        image: '', natural_percent: 92,
        description: 'Booste la mémoire et la concentration avec des nootropiques naturels.',
        ingredients: ['Bacopa', 'Ginkgo biloba', "Lion's Mane", 'Zinc'],
        symptoms: ['Manque de focus', 'Mémoire faible', 'Brouillard mental', 'Fatigue cognitive'],
    },
    {
        id: 6, type: 'product', name: 'Détox Cellulaire', category: 'Détox',
        price: 48000, old_price: null, rating: 4.8, reviews: 67,
        image: '', natural_percent: 100,
        description: "Élimine les toxines accumulées et purifie l'organisme en profondeur.",
        ingredients: ['Chardon-marie', 'Curcuma', 'Artichaut', 'Spiruline'],
        symptoms: ["Toxines accumulées", 'Teint terne', "Manque d'énergie", 'Lourdeurs'],
    },

    // ── All products ──
    {
        id: 7, type: 'product', name: 'Racine de Moringa', category: 'Immunité',
        price: 29000, old_price: null, rating: 4.6, reviews: 55,
        image: '', natural_percent: 100,
        description: 'La plante miracle africaine riche en vitamines et minéraux essentiels.',
        ingredients: ['Moringa oleifera', 'Vitamine C naturelle', 'Fer', 'Calcium'],
        symptoms: ['Carences nutritionnelles', 'Faiblesse générale', 'Immunité basse'],
    },
    {
        id: 8, type: 'product', name: 'Gingembre Forte', category: 'Digestion',
        price: 25000, old_price: 32000, rating: 4.5, reviews: 43,
        image: '', natural_percent: 100,
        description: "Extrait concentré de gingembre africain pour une digestion optimale.",
        ingredients: ['Gingembre', 'Poivre noir', 'Citron', 'Miel'],
        symptoms: ['Nausées', 'Indigestion', 'Douleurs abdominales'],
    },
    {
        id: 9, type: 'product', name: 'Baobab Vital', category: 'Énergie',
        price: 34000, old_price: null, rating: 4.7, reviews: 89,
        image: '', natural_percent: 98,
        description: 'La pulpe de baobab pour une énergie durable et un bien-être quotidien.',
        ingredients: ['Baobab', 'Datte', 'Spiruline', 'Fer'],
        symptoms: ['Fatigue chronique', 'Manque de vitalité', 'Faiblesse physique'],
    },
    {
        id: 10, type: 'product', name: 'Kinkéliba Zen', category: 'Stress',
        price: 31000, old_price: 38000, rating: 4.8, reviews: 71,
        image: '', natural_percent: 100,
        description: "La plante apaisante du Sénégal pour calmer le stress et l'anxiété.",
        ingredients: ['Kinkéliba', 'Citronnelle', 'Mélisse', 'Magnésium'],
        symptoms: ['Stress', 'Anxiété légère', 'Tensions musculaires'],
    },
    {
        id: 11, type: 'product', name: 'Bissap Pur', category: 'Détox',
        price: 22000, old_price: null, rating: 4.4, reviews: 36,
        image: '', natural_percent: 100,
        description: 'Hibiscus africain riche en antioxydants pour purifier et revitaliser.',
        ingredients: ['Hibiscus', 'Citron', 'Gingembre', 'Vitamine C'],
        symptoms: ['Toxines', 'Mauvaise circulation', 'Radicaux libres'],
    },
    {
        id: 12, type: 'product', name: 'Ashwagandha Bio', category: 'Focus',
        price: 44000, old_price: 50000, rating: 4.9, reviews: 112,
        image: '', natural_percent: 95,
        description: "L'adaptogène roi pour le focus, la mémoire et la résistance au stress.",
        ingredients: ['Ashwagandha', 'Poivre noir', 'Vitamine B6', 'Zinc'],
        symptoms: ['Fatigue mentale', 'Manque de concentration', 'Stress', 'Anxiété'],
    },

    // ── Kits ──
    {
        id: 13, type: 'kit', name: 'Kit Bien-être Total', category: 'Kit',
        price: 99000, old_price: 130000, rating: 4.9, reviews: 88,
        image: '', natural_percent: 98,
        description: 'Un programme complet pour retrouver vitalité, sérénité et équilibre au quotidien.',
        ingredients: ['Complexe Adaptogène', 'Immuno Shield+', 'Détox Cellulaire'],
        symptoms: ['Stress & épuisement', 'Immunité fragilisée', 'Toxines accumulées', 'Manque de vitalité'],
    },
    {
        id: 14, type: 'kit', name: 'Kit Immunité Famille', category: 'Kit',
        price: 85000, old_price: 110000, rating: 4.8, reviews: 64,
        image: '', natural_percent: 100,
        description: 'Protégez toute la famille avec nos boucliers naturels anti-infections.',
        ingredients: ['Immuno Shield+', 'Racine de Moringa', 'Gingembre Forte'],
        symptoms: ['Rhumes fréquents', 'Infections récurrentes', 'Faiblesse immunitaire', 'Fatigue saisonnière'],
    },
    {
        id: 15, type: 'kit', name: 'Kit Détox 30 jours', category: 'Kit',
        price: 79000, old_price: null, rating: 4.7, reviews: 52,
        image: '', natural_percent: 100,
        description: "Cure complète de 30 jours pour purifier le corps et retrouver de l'éclat.",
        ingredients: ['Détox Cellulaire', 'Bissap Pur', 'Flora Balance'],
        symptoms: ['Toxines accumulées', 'Teint terne', 'Ballonnements', 'Fatigue chronique'],
    },
    {
        id: 16, type: 'kit', name: 'Kit Sommeil Profond', category: 'Kit',
        price: 72000, old_price: 90000, rating: 5.0, reviews: 140,
        image: '', natural_percent: 95,
        description: 'Retrouvez un sommeil profond et réparateur dès la première semaine.',
        ingredients: ['Nuit Sereine', 'Kinkéliba Zen', 'Magnésium marin'],
        symptoms: ['Insomnie', 'Réveils nocturnes', 'Anxiété du soir', 'Fatigue au réveil'],
    },
    {
        id: 17, type: 'kit', name: 'Kit Focus Étudiant', category: 'Kit',
        price: 68000, old_price: null, rating: 4.6, reviews: 47,
        image: '', natural_percent: 92,
        description: 'Optimisez concentration, mémoire et performance intellectuelle pour les examens.',
        ingredients: ['Cognitive Pro', 'Ashwagandha Bio', 'Baobab Vital'],
        symptoms: ["Manque de focus", 'Fatigue mentale', "Stress d'examen", 'Mémoire faible'],
    },
    {
        id: 18, type: 'kit', name: 'Kit Énergie Active', category: 'Kit',
        price: 91000, old_price: 115000, rating: 4.8, reviews: 76,
        image: '', natural_percent: 97,
        description: 'Carburant naturel pour les actifs qui veulent performer sans stimulants chimiques.',
        ingredients: ['Baobab Vital', 'Cognitive Pro', 'Gingembre Forte'],
        symptoms: ['Fatigue physique', "Manque d'énergie", 'Récupération lente', 'Baisse de motivation'],
    },
];

// ─── TAGS ─────────────────────────────────────────────────────────────────────

const tagRows = [
    // Ingredients
    ...['Moringa', 'Gingembre', 'Curcuma', 'Baobab', 'Ashwagandha', 'Rhodiole', 'Basilic sacré',
        'Magnésium', 'Psyllium', 'Aloès vera', 'Fenouil', 'Camomille', 'Valériane', 'Passiflore',
        'Mélatonine végétale', 'Charbon végétal', 'Bacopa', 'Ginkgo biloba', "Lion's Mane", 'Zinc',
        'Chardon-marie', 'Artichaut', 'Spiruline', 'Propolis', 'Kinkéliba', 'Citronnelle', 'Mélisse',
        'Hibiscus', 'Réglisse', 'Menthe poivrée', 'Papaye', 'Mastic', 'Argile blanche', 'Poivre noir',
        'Citron', 'Miel', 'Vitamine C naturelle', 'Fer', 'Calcium', 'Vitamine B6',
    ].map(name => ({ type: 'ingredient', name })),

    // Symptoms
    ...['Stress chronique', 'Fatigue mentale', 'Irritabilité', 'Manque de concentration',
        'Infections récurrentes', 'Faiblesse immunitaire', 'Rhumes fréquents', 'Insomnie',
        'Réveils nocturnes', 'Anxiété du soir', 'Fatigue au réveil', 'Ballonnements',
        'Transit irrégulier', 'Inconforts digestifs', 'Constipation', 'Toxines accumulées',
        'Teint terne', "Manque d'énergie", 'Lourdeurs', 'Manque de focus', 'Mémoire faible',
        'Brouillard mental', 'Fatigue cognitive', 'Nausées', 'Indigestion', 'Douleurs abdominales',
        'Carences nutritionnelles', 'Faiblesse générale', 'Immunité basse', 'Fatigue chronique',
        'Manque de vitalité', 'Faiblesse physique', 'Stress', 'Anxiété légère', 'Tensions musculaires',
        'Gastrite', 'Reflux', 'Hyperacidité', "Brûlures d'estomac", 'Mauvaise circulation',
        'Radicaux libres', 'Récupération lente', 'Baisse de motivation', 'Fatigue physique',
    ].map(name => ({ type: 'symptom', name })),

    // Maladies
    ...['Gastrite', 'Ulcère gastrique', 'Reflux gastro-œsophagien', 'Hépatite', 'Paludisme',
        'Typhoïde', 'Anémie', 'Diabète', 'Hypertension artérielle', 'Arthrose', 'Arthrite',
        'Rhumatismes', 'Asthme', 'Bronchite chronique', 'Sinusite chronique', 'Constipation chronique',
        'Côlon irritable', 'Parasitose intestinale', 'Insomnie chronique', 'Dépression légère',
        'Anxiété généralisée', 'Ménopause', 'Infertilité légère', 'Prostatite', 'Obésité',
        'Cholestérol élevé', 'Migraine chronique', 'Eczéma', 'Psoriasis', 'Acné', 'Mycose',
    ].map(name => ({ type: 'maladie', name })),
];

// ─── RUNNER ───────────────────────────────────────────────────────────────────

async function seed() {
    console.log('🚀 Seeding new Supabase DB: tvhqldvmmbslrcbcwhhs');
    console.log('');

    // 1. Site config
    console.log('📝 Seeding itna_site_config…');
    const { error: cfgErr } = await supabase
        .from('itna_site_config')
        .upsert(siteConfigRows, { onConflict: 'key' });
    if (cfgErr) {
        console.error('  ❌ site_config error:', cfgErr.message);
    } else {
        console.log(`  ✅ ${siteConfigRows.length} rows upserted`);
    }

    // 2. Products
    console.log('📦 Seeding itna_products…');
    const { error: prodErr } = await supabase
        .from('itna_products')
        .upsert(productRows, { onConflict: 'id' });
    if (prodErr) {
        console.error('  ❌ products error:', prodErr.message);
    } else {
        console.log(`  ✅ ${productRows.length} rows upserted`);
    }

    // 3. Tags
    console.log('🏷️  Seeding itna_tags…');
    const { error: tagErr } = await supabase
        .from('itna_tags')
        .upsert(tagRows, { onConflict: 'type,name' });
    if (tagErr) {
        console.error('  ❌ tags error:', tagErr.message);
    } else {
        console.log(`  ✅ ${tagRows.length} rows upserted`);
    }

    console.log('');
    console.log('✅ Done! Remember to re-upload product images via the admin panel.');
    console.log('   Bucket: the-bucket');
}

seed().catch(console.error);
