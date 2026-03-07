-- ================================================================
-- ITNA – Tags Table & Seed
-- Run in Supabase SQL Editor
-- ================================================================

create table if not exists itna_tags (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('ingredient', 'symptom', 'maladie')),
  name text not null,
  created_at timestamptz default now(),
  unique (type, name)
);

-- Seed: ingredients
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
  ('ingredient', 'Vitamine C naturelle'), ('ingredient', 'Fer'), ('ingredient', 'Calcium'), ('ingredient', 'Vitamine B6')
on conflict do nothing;

-- Seed: symptoms
insert into itna_tags (type, name) values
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
  ('symptom', 'Récupération lente'), ('symptom', 'Baisse de motivation'), ('symptom', 'Fatigue physique')
on conflict do nothing;

-- Seed: maladies
insert into itna_tags (type, name) values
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
on conflict do nothing;
