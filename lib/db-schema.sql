-- ============================================================
-- ITNA Shop – Supabase DB Schema
-- Table prefix: itna_
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard
-- ============================================================

-- Tags table (Ingredients, Symptoms, Diseases)
create table if not exists itna_tags (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('ingredient', 'symptom', 'maladie')),
  name text not null,
  created_at timestamptz default now(),
  unique (type, name)
);

-- Products table
create table if not exists itna_products (
  id            serial primary key,
  type          text        not null default 'product',  -- 'product' | 'kit'
  name          text        not null,
  category      text        not null,
  price         numeric     not null,
  old_price     numeric,
  rating        numeric     not null default 0,
  reviews       int         not null default 0,
  image         text,
  description   text,
  ingredients   text[]      not null default '{}',
  symptoms      text[]      not null default '{}',
  natural_percent int       not null default 100,
  is_visible    boolean     not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Orders table
create table if not exists itna_orders (
  id              uuid        primary key default gen_random_uuid(),
  customer_name   text        not null,
  customer_email  text,
  customer_phone  text,
  items           jsonb       not null default '[]',
  total           numeric     not null,
  status          text        not null default 'pending', -- pending | processing | shipped | delivered | cancelled
  notes           text,
  address         text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- Messages / Contact
create table if not exists itna_messages (
  id              uuid        primary key default gen_random_uuid(),
  message         text        not null,
  status          text        not null default 'unread', -- unread | read | archived
  phone           text,
  created_at      timestamptz not null default now()
);

-- Site config (key-value store for editable site content)
create table if not exists itna_site_config (
  key         text        primary key,
  value       text,
  label       text,         -- human-readable label for admin UI
  section     text,         -- 'hero' | 'colors' | 'banner' | 'footer' | 'trust'
  updated_at  timestamptz not null default now()
);

-- ── Auto-update updated_at ──────────────────────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace trigger itna_products_updated_at
  before update on itna_products
  for each row execute function update_updated_at();

create or replace trigger itna_orders_updated_at
  before update on itna_orders
  for each row execute function update_updated_at();

create or replace trigger itna_site_config_updated_at
  before update on itna_site_config
  for each row execute function update_updated_at();

-- ── Seed: default site config values ───────────────────────────
insert into itna_site_config (key, value, label, section) values
  ('hero_title',        'Boutique de Soins naturels',                                     'Titre Hero',            'hero'),
  ('hero_subtitle',     'Achetez directement vos remèdes et produits naturels africains. Livraison rapide, paiement sécurisé, qualité certifiée.', 'Sous-titre Hero', 'hero'),
  ('hero_badge',        'Achetez vos médicaments naturels africains en ligne',             'Badge Hero',            'hero'),
  ('hero_cta',          'Accéder à la boutique',                                           'Bouton CTA',            'hero'),
  ('color_primary',     '#1B4332',                                                          'Couleur principale',    'colors'),
  ('color_accent',      '#B79344',                                                          'Couleur accent',        'colors'),
  ('color_secondary',   '#D8F3DC',                                                          'Couleur secondaire',    'colors'),
  ('color_orange',      '#FF8C00',                                                          'Couleur orange',        'colors'),
  ('banner_text',       '🌿 Livraison gratuite dès 50 000 Fcfa · 100% naturel · Origine Afrique 🌱', 'Texte bannière', 'banner'),
  ('banner_bg',         '#1B4332',                                                          'Fond bannière',         'banner'),
  ('trust_1',           'Plantes africaines certifiées',                                    'Badge confiance 1',     'trust'),
  ('trust_2',           'Remèdes naturels',                                                 'Badge confiance 2',     'trust'),
  ('trust_3',           'Origine Afrique',                                                  'Badge confiance 3',     'trust'),
  ('footer_phone',      '+225 00 00 00 00',                                                 'Téléphone',             'footer'),
  ('footer_email',      'contact@itna.shop',                                                'Email',                 'footer'),
  ('footer_address',    'Abidjan, Côte d''Ivoire',                                          'Adresse',               'footer')
on conflict (key) do nothing;

-- ── Seed: products from static data ────────────────────────────
insert into itna_products (type, name, category, price, old_price, rating, reviews, image, description, ingredients, symptoms, natural_percent) values
  ('product', 'Colon Propre',              'Digestion', 45000, 55000, 4.9, 128, '/produits/colon-propre.webp',              'Formule purifiante pour un côlon sain et un transit régulier.',           ARRAY['Psyllium','Aloès vera','Charbon végétal','Papaye'],           ARRAY['Constipation','Ballonnements','Transit lent','Inconforts digestifs'], 98),
  ('product', 'Corps Pur',                 'Détox',     39000, null,  4.8,  94, '/produits/corps-pure.webp',                'Purification totale du corps avec des plantes africaines detoxifiantes.',  ARRAY['Moringa','Gingembre','Curcuma','Baobab'],                      ARRAY['Toxines accumulées','Peau terne','Fatigue','Ballonnements'],          100),
  ('product', 'Digest Health',             'Digestion', 42000, 52000, 5.0, 156, '/produits/digest-health.webp',             'Soutien digestif complet pour un confort intestinal optimal.',             ARRAY['Valériane','Fenouil','Menthe poivrée','Camomille'],            ARRAY['Brûlures d''estomac','Douleurs abdominales','Digestion lente'],       95),
  ('product', 'Pylor Health',              'Immunité',  38000, null,  4.7,  82, '/produits/pylor-health.webp',              'Protection naturelle contre les bactéries et renforcement gastrique.',    ARRAY['Mastic','Réglisse','Propolis','Zinc'],                         ARRAY['Helicobacter pylori','Gastrite','Ulcères'],                          100),
  ('product', 'VitalGastrite Capsules',    'Digestion', 52000, 65000, 4.9, 201, '/produits/vitalgastrite-capsules.webp',    'Capsules apaisantes pour gastrite et hyperacidité chronique.',            ARRAY['Aloe vera','Curcuma','Réglisse','Argile blanche'],             ARRAY['Gastrite','Reflux','Hyperacidité','Brûlures d''estomac'],             92),
  ('kit',     'Kit Santé Digestive',       'Kit',       99000, 130000, 4.9, 88, '/produits/digest-health.webp',             'Programme complet 30 jours pour une santé digestive optimale.',           ARRAY['Colon Propre','Digest Health','VitalGastrite Capsules'],       ARRAY['Problèmes digestifs','Gastrite','Transit irrégulier','Ballonnements'],98),
  ('kit',     'Kit Détox & Corps Pur',     'Kit',       85000, 110000, 4.8, 64, '/produits/corps-pure.webp',                'Cure détox complète pour purifier et revitaliser l''organisme.',          ARRAY['Corps Pur','Pylor Health','Moringa'],                          ARRAY['Toxines','Peau terne','Fatigue chronique'],                          100),
  ('kit',     'Kit Protection Gastrique',  'Kit',       79000, null,   4.7, 52, '/produits/vitalgastrite-capsules.webp',    'Protection et guérison naturelle de l''estomac en profondeur.',           ARRAY['Pylor Health','VitalGastrite Capsules','Aloe vera'],           ARRAY['Ulcères','Gastrite','Reflux','Douleurs gastriques'],                  100)
on conflict do nothing;

-- ── Seed: tags ────────────────────────────────────────────────
insert into itna_tags (type, name) values
  ('ingredient', 'Moringa'), ('ingredient', 'Gingembre'), ('ingredient', 'Curcuma'), ('ingredient', 'Baobab'),
  ('ingredient', 'Ashwagandha'), ('ingredient', 'Rhodiole'), ('ingredient', 'Basilic sacré'), ('ingredient', 'Magnésium'),
  ('ingredient', 'Psyllium'), ('ingredient', 'Aloès vera'), ('ingredient', 'Fenouil'), ('ingredient', 'Camomille'),
  ('ingredient', 'Valériane'), ('ingredient', 'Passiflore'), ('ingredient', 'Mélatonine végétale'), ('ingredient', 'Charbon végétal'),
  ('ingredient', 'Bacopa'), ('ingredient', 'Ginkgo biloba'), ('ingredient', 'Lion''s Mane'), ('ingredient', 'Zinc'),
  ('ingredient', 'Chardon-marie'), ('ingredient', 'Artichaut'), ('ingredient', 'Spiruline'), ('ingredient', 'Propolis'),
  ('ingredient', 'Kinkéliba'), ('ingredient', 'Citronnelle'), ('ingredient', 'Mélisse'), ('ingredient', 'Hibiscus'),
  ('ingredient', 'Réglisse'), ('ingredient', 'Menthe poivrée'), ('ingredient', 'Papaye'), ('ingredient', 'Mastic'),
  ('ingredient', 'Argile blanche'), ('ingredient', 'Poivre noir'), ('ingredient', 'Citron'), ('ingredient', 'Miel'),
  ('ingredient', 'Vitamine C naturelle'), ('ingredient', 'Fer'), ('ingredient', 'Calcium'), ('ingredient', 'Vitamine B6'),
  ('symptom', 'Stress chronique'), ('symptom', 'Fatigue mentale'), ('symptom', 'Irritabilité'), ('symptom', 'Manque de concentration'),
  ('symptom', 'Infections récurrentes'), ('symptom', 'Faiblesse immunitaire'), ('symptom', 'Rhumes fréquents'),
  ('symptom', 'Insomnie'), ('symptom', 'Réveils nocturnes'), ('symptom', 'Anxiété du soir'), ('symptom', 'Fatigue au réveil'),
  ('symptom', 'Ballonnements'), ('symptom', 'Transit irrégulier'), ('symptom', 'Inconforts digestifs'), ('symptom', 'Constipation'),
  ('symptom', 'Toxines accumulées'), ('symptom', 'Teint terne'), ('symptom', 'Manque d''énergie'), ('symptom', 'Lourdeurs'),
  ('symptom', 'Manque de focus'), ('symptom', 'Mémoire faible'), ('symptom', 'Brouillard mental'), ('symptom', 'Fatigue cognitive'),
  ('symptom', 'Nausées'), ('symptom', 'Indigestion'), ('symptom', 'Douleurs abdominales'),
  ('symptom', 'Carences nutritionnelles'), ('symptom', 'Faiblesse générale'), ('symptom', 'Immunité basse'),
  ('symptom', 'Fatigue chronique'), ('symptom', 'Manque de vitalité'), ('symptom', 'Faiblesse physique'),
  ('symptom', 'Stress'), ('symptom', 'Anxiété légère'), ('symptom', 'Tensions musculaires'),
  ('symptom', 'Gastrite'), ('symptom', 'Reflux'), ('symptom', 'Hyperacidité'), ('symptom', 'Brûlures d''estomac'),
  ('symptom', 'Mauvaise circulation'), ('symptom', 'Radicaux libres'), ('symptom', 'Rhumes fréquents'),
  ('symptom', 'Récupération lente'), ('symptom', 'Baisse de motivation'), ('symptom', 'Fatigue physique'),
  ('maladie', 'Gastrite'), ('maladie', 'Ulcère gastrique'), ('maladie', 'Reflux gastro-œsophagien'),
  ('maladie', 'Hépatite'), ('maladie', 'Paludisme'), ('maladie', 'Typhoïde'),
  ('maladie', 'Anémie'), ('maladie', 'Diabète'), ('maladie', 'Hypertension artérielle'),
  ('maladie', 'Arthrose'), ('maladie', 'Arthrite'), ('maladie', 'Rhumatismes'),
  ('maladie', 'Asthme'), ('maladie', 'Bronchite chronique'), ('maladie', 'Sinusite chronique'),
  ('maladie', 'Constipation chronique'), ('maladie', 'Côlon irritable'), ('maladie', 'Parasitose intestinale'),
  ('maladie', 'Insomnie chronique'), ('maladie', 'Dépression légère'), ('maladie', 'Anxiété généralisée'),
  ('maladie', 'Ménopause'), ('maladie', 'Infertilité légère'), ('maladie', 'Prostatite'),
  ('maladie', 'Obésité'), ('maladie', 'Cholestérol élevé'), ('maladie', 'Migraine chronique'),
  ('maladie', 'Eczéma'), ('maladie', 'Psoriasis'), ('maladie', 'Acné'), ('maladie', 'Mycose')
on conflict (type, name) do nothing;
