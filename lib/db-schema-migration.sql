-- ================================================================
-- ITNA – Complete Site Config Seed
-- Run this in Supabase SQL Editor to populate ALL editable content.
-- Safe to run multiple times (on conflict do nothing).
-- ================================================================

insert into itna_site_config (key, value, label, section) values

  -- ── HEADER ──────────────────────────────────────────────────────
  ('header_phone',              '+2250708912533',                                                             'Numéro de téléphone',           'header'),
  ('header_facebook_url',       'https://facebook.com/itnaafrique',                                          'Lien page Facebook',             'header'),
  ('header_facebook_label',     'Facebook',                                                                   'Texte lien Facebook',           'header'),

  -- ── HERO ────────────────────────────────────────────────────────
  ('hero_badge',                'Achetez vos médicaments naturels africains en ligne',                        'Badge (petit texte en haut)',    'hero'),
  ('hero_title',                'Boutique de Soins naturels',                                                 'Grand titre',                   'hero'),
  ('hero_subtitle',             'Achetez directement vos remèdes et produits naturels africains. Livraison rapide, paiement sécurisé, qualité certifiée.', 'Sous-titre', 'hero'),
  ('hero_cta',                  'Accéder à la boutique',                                                      'Bouton principal',              'hero'),
  ('hero_image',                '',                                                                           'Image principale (optionnel)',  'hero'),
  ('hero_badge_concentration',  '98%',                                                                        'Badge flottant: Concentration', 'hero'),
  ('hero_badge_ethical',        'Éthique',                                                                    'Badge flottant: Récolte',       'hero'),
  ('hero_badge_formula',        'Brevetée',                                                                   'Badge flottant: Formule',       'hero'),

  -- ── BANNER ──────────────────────────────────────────────────────
  ('banner_text',               '🌿 Livraison gratuite dès 50 000 Fcfa · 100% naturel · Origine Afrique 🌱', 'Texte du bandeau défilant',     'banner'),
  ('banner_bg',                 '#1B4332',                                                                    'Couleur fond du bandeau',       'banner'),

  -- ── PRODUCTS SECTION ─────────────────────────────────────────────
  ('products_title_best',       'Nos meilleurs produits',                                                     'Titre "Meilleurs produits"',    'produits'),
  ('products_subtitle_best',    'Les formules les plus populaires de notre gamme',                            'Sous-titre "Meilleurs"',        'produits'),
  ('products_title_all',        'Nos produits',                                                               'Titre "Tous les produits"',     'produits'),
  ('products_subtitle_all',     'Toute notre gamme de phytothérapie africaine',                               'Sous-titre "Tous les produits"','produits'),
  ('products_title_kits',       'Nos kits',                                                                   'Titre "Kits"',                  'produits'),
  ('products_subtitle_kits',    'Des programmes complets pour des résultats ciblés',                          'Sous-titre "Kits"',             'produits'),
  ('products_cta_all',          'Voir tous les produits',                                                     'Bouton "Voir tous"',            'produits'),

  -- ── SMART TRACKER / PROTOCOL ──────────────────────────────────────
  ('tracker_badge',             'Protocole Personnalisé',                                                     'Badge section Protocole',       'protocole'),
  ('tracker_title',             'Votre Protocole de Bien-être',                                               'Titre section Protocole',       'protocole'),
  ('tracker_subtitle',          'Un accompagnement sur mesure, calibré sur votre rythme biologique',          'Sous-titre Protocole',          'protocole'),
  ('tracker_results',           'Résultats visibles dès la première semaine',                                 'Texte résultats visibles',      'protocole'),

  -- ── MESSAGE PLATFORM / CONTACT ────────────────────────────────────
  ('contact_badge',             'Envoyez un message à la plateforme',                                         'Badge section Contact',         'contact'),
  ('contact_title',             'Besoin d''aide ou d''information ?',                                         'Titre section Contact',         'contact'),
  ('contact_subtitle',          'Posez votre question ou demande, notre équipe vous répondra rapidement pour faciliter votre achat ou suivi.', 'Sous-titre Contact', 'contact'),
  ('contact_suggestion_1',      'Demander un produit spécifique',                                             'Suggestion 1',                  'contact'),
  ('contact_suggestion_2',      'Obtenir des conseils d''utilisation',                                       'Suggestion 2',                  'contact'),
  ('contact_suggestion_3',      'Suivi de commande ou livraison',                                             'Suggestion 3',                  'contact'),
  ('contact_send_btn',          'Envoyer',                                                                    'Libellé du bouton Envoyer',     'contact'),

  -- ── TRUST BADGES ──────────────────────────────────────────────────
  ('trust_1',                   'Plantes africaines certifiées',                                              'Badge confiance 1',             'trust'),
  ('trust_2',                   'Remèdes naturels',                                                           'Badge confiance 2',             'trust'),
  ('trust_3',                   'Origine Afrique',                                                            'Badge confiance 3',             'trust'),

  -- ── COLORS ────────────────────────────────────────────────────────
  ('color_primary',             '#1B4332',                                                                    'Couleur principale (vert foncé)','colors'),
  ('color_accent',              '#B79344',                                                                    'Couleur accent (or)',            'colors'),
  ('color_secondary',           '#D8F3DC',                                                                    'Couleur secondaire (vert clair)','colors'),
  ('color_orange',              '#FF8C00',                                                                    'Couleur orange (kits)',          'colors'),

  -- ── FOOTER ────────────────────────────────────────────────────────
  ('footer_tagline',            'La sagesse africaine des plantes au service de votre santé et vitalité. Formulations inspirées des traditions locales et validées par des experts africains.', 'Slogan pied de page', 'footer'),
  ('footer_delivery',           'Livraison Gratuite dès 50 Fcfa',                                            'Texte livraison gratuite',      'footer'),
  ('footer_payment',            'Paiement Sécurisé',                                                         'Texte paiement sécurisé',       'footer'),
  ('footer_certified',          'Plantes africaines certifiées & remèdes naturels',                          'Texte certification',           'footer'),
  ('footer_phone',              '+225 00 00 00 00',                                                          'Téléphone affiché en bas',      'footer'),
  ('footer_email',              'contact@itna.shop',                                                         'Email affiché en bas',          'footer'),
  ('footer_address',            'Abidjan, Côte d''Ivoire',                                                   'Adresse',                       'footer'),
  ('footer_instagram_url',      '#',                                                                          'Lien Instagram',                'footer'),
  ('footer_facebook_url',       'https://facebook.com/itnaafrique',                                         'Lien Facebook pied de page',    'footer'),
  ('footer_copyright',          '© 2026 ITNA. Tous droits réservés.',                                       'Copyright',                     'footer')

on conflict (key) do nothing;
