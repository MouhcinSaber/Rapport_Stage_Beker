// ── DATA ─────────────────────────────────────────────────────────
export const COLORS = {
  ct: '#005F73',
  cm: '#0A9396',
  cd: '#003D47',
  cl: '#E0FBFC',
  co: '#EE9B00',
};

export const KPI_DATA = [
  { val: '+4 Mds $', lbl: 'Valeur production nationale 2024' },
  { val: '82 %',     lbl: 'Couverture des besoins nationaux' },
  { val: '515 M $',  lbl: 'Facture import 2024 (en nette baisse)' },
  { val: '230+',     lbl: 'Unités de production en Algérie' },
];

export const IMPORT_CHART = [
  { year: '2020', val: 1250, pct: 100 },
  { year: '2021', val: 1120, pct: 89.6 },
  { year: '2022', val: 1250, pct: 100 },
  { year: '2023', val: 780,  pct: 62.4 },
  { year: '2024', val: 515,  pct: 41.2, badge: '-58%' },
];

export const RANKING = [
  { rank: 1,  lab: 'El Kendi',              pays: '🇩🇿 Algérie',    ca: 31.3,  produit: 'Exval' },
  { rank: 2,  lab: 'Hikma Pharmaceuticals', pays: '🇯🇴 Jordanie',   ca: 23.94, produit: 'Amoclan' },
  { rank: 3,  lab: 'Novo Nordisk',          pays: '🇩🇰 Danemark',   ca: 22.76, produit: 'NovoMix 30' },
  { rank: 4,  lab: 'Biopharm',              pays: '🇩🇿 Algérie',    ca: 22.64, produit: 'Zecuf' },
  { rank: 5,  lab: 'Bayer',                 pays: '🇩🇪 Allemagne',  ca: 21.73, produit: 'Supradyn' },
  { rank: 6,  lab: 'Sanofi',                pays: '🇫🇷 France',     ca: 18.08, produit: 'Pyostacine' },
  { rank: 7,  lab: 'Biocare Biotech',       pays: '🇩🇿 Algérie',    ca: 14.24, produit: 'Glarus' },
  { rank: 8,  lab: 'Pharmalliance',         pays: '🇩🇿 Algérie',    ca: 13.86, produit: 'Esoproton' },
  { rank: 9,  lab: 'Beker Laboratoires ★',  pays: '🇩🇿 Algérie',    ca: 13.72, produit: 'Trombix®', highlight: true },
  { rank: 10, lab: 'Merinal',               pays: '🇩🇿 Algérie',    ca: 13.14, produit: 'Ferro Sanol Gyn' },
];

export const FICHE = [
  ["Raison sociale",    "Laboratoires BEKER®"],
  ["Date de création",  "2004 — premier site à Dar El Beïda, Alger"],
  ["Fondateur / PDG",   "M. Rachid Kerrar"],
  ["Statut juridique",  "Entité de droit algérien — Secteur privé"],
  ["Spécialité",        "Médicaments génériques — Formes sèches (comprimés, gélules, poudres)"],
  ["Slogan",            "« Because We Care »"],
  ["Effectif",          "Environ 1 000 employés"],
  ["Siège social",      "Zone d'Activité de Dar El Beïda — 16100 Alger"],
  ["Site de production","Oued Smar, Alger (site opérationnel principal)"],
  ["Classement 2024",   "9ème rang — marché pharmaceutique algérien"],
  ["Présence digitale", "Facebook ~28 000 · LinkedIn ~53 000 abonnés"],
  ["Site web",          "bekerlaboratoires.com"],
];

export const TIMELINE = [
  { year: '2004',  desc: "Fondation — Premier site à Dar El Beïda" },
  { year: '~2010', desc: "Expansion — Site de production à Oued Smar" },
  { year: '2016',  desc: "Entrée dans le Top 10 national" },
  { year: '2024',  desc: "9ème rang national · CA officinal 13,72 M$" },
  { year: '2026',  desc: "Notre stage · Orientation export internationale", active: true },
];

export const PRODUCTION = [
  { num: '①', name: "R&D & Formulation",           desc: "Développement in-house des nouvelles formulations. ~20 nouvelles molécules par an. Aucun recours à des licences externes — avantage compétitif majeur." },
  { num: '②', name: "Sourcing API",                 desc: "Achat des Principes Actifs (API) auprès de fournisseurs certifiés. Contrôle de conformité des lots entrants (certificats d'analyse, tests de pureté)." },
  { num: '③', name: "Fabrication (Formes Sèches)",  desc: "Pesée précise → granulation (humide ou sèche) → compression (comprimés) ou encapsulage (gélules). Clean rooms à atmosphère contrôlée." },
  { num: '④', name: "Contrôle Qualité",             desc: "Tests de dissolution, de stabilité (accélérés et temps réel), contrôle microbiologique. Vérification de conformité aux spécifications de l'AMM." },
  { num: '⑤', name: "Conditionnement & Libération", desc: "Mise sous blister (PVC/Aluminium), cartonnage, étiquetage. Libération finale par le pharmacien responsable avant expédition vers les grossistes." },
];

export const PRODUCTS = [
  {
    icon: '❤️',
    bu: 'BU Cardio · 1er contributeur CA 2024',
    name: 'Cardiovasculaire',
    items: ['Trombix® (anticoagulant)', 'Amlodipine BEKER®', 'Indapamide BEKER LP®', 'Co Valastan®'],
    accent: '#005F73',
  },
  {
    icon: '🧠',
    bu: 'BU SNC · Haute spécialité médicale',
    name: 'Système Nerveux Central',
    items: ["Quétiapine BEKER LP® (bipolaire)", "Donepezil BEKER® (Alzheimer)", "Paroxétine BEKER® (dépression)", "Amisulpride BEKER®"],
    accent: '#0A9396',
  },
  {
    icon: '🦠',
    bu: 'Fort impact social · Accessibilité',
    name: 'Hépatologie — Hépatite C',
    items: ['Combinaison 2 antiviraux', 'Pan-génotypique', 'Accessibilité tarifaire maximisée'],
    accent: '#2D6A4F',
  },
  {
    icon: '🌿',
    bu: 'Diversification · Bien-être',
    name: 'Back to Roots (B2R)',
    items: ["Gamme naturelle", "Santé féminine & vitalité", "Phytothérapie & compléments"],
    accent: '#EE9B00',
  },
  {
    icon: '💧',
    bu: 'Force de vente spécialisée',
    name: 'BU Urologie',
    items: ['Traitements des pathologies urinaires'],
    accent: '#0A9396',
  },
  {
    icon: '🩺',
    bu: 'Marché en forte croissance nationale',
    name: 'BU Diabétologie',
    items: ['Traitements du diabète (formes sèches)'],
    accent: '#005F73',
  },
];

export const DOC_POLES = [
  { icon: '🏃', name: "Front-office Terrain",     desc: "Visites quotidiennes chez médecins et pharmaciens. Méthode UAD (binôme superviseur + délégué). Objectif : environ 210 visites par zone et par période." },
  { icon: '📊', name: "Back-office & Coordination",desc: "Superviseure : Lylia. Coordination des flux de commandes, analyse des données de vente, interface entre terrain et support administratif." },
  { icon: '💰', name: "Recouvrement",              desc: "Responsable : Feriel. Suivi des échéances des grossistes partenaires, relance des comptes en retard, gestion des litiges financiers." },
  { icon: '🗂️', name: "Assistance de Direction",  desc: "Mme/M. Lamrani. Secrétariat, gestion des agendas, coordination administrative inter-pôles et liaison Finance / SI." },
  { icon: '📣', name: "Trade Marketing",            desc: "Yacine Krimat. Lien entre l'image de marque Beker et les actions promotionnelles. Analyse sell-in/sell-out via CRM." },
];

export const SKILLS = [
  { key: "Stratégie Commerciale B2B & Distribution", val: "Modèle 100 % indirect (Beker → Grossiste → Pharmacie → Patient). Distinction sell-in/sell-out. Rôle central du KAM." },
  { key: "Marketing Pharmaceutique & Segmentation BU",val: "Organisation par BU (Cardio, SNC, Urologie, Diabéto) et logique de spécialisation médicale. Dualité VM/VP." },
  { key: "Négociation & Facteur Humain",              val: "80 % de la performance = relationnel (M. Merzeg). Dans un marché de génériques, la qualité du lien humain crée la différenciation." },
  { key: "CRM & Gestion Administrative",              val: "Initiation au CRM et à son rôle dans la traçabilité des commandes. Cycle complet : Commande Directe, Initiative, Institutionnelle, DP." },
  { key: "Réglementation & Normes BPF",               val: "Rigueur réglementaire du secteur (AMM, BPF/GMP, BPD). La conformité n'est pas une option mais une condition d'existence." },
  { key: "Management d'Équipe Terrain",               val: "Leadership par l'exemple de M. Merzeg, culture de la performance. Dynamique d'une force de vente de 60 personnes." },
  { key: "Vision Sectorielle",                        val: "Panorama du marché algérien (230+ laboratoires). Positionnement de Beker face à El Kendi, Hikma, Biopharm." },
];

export const GLOSSARY = [
  { term: 'AMM',       def: "Autorisation de Mise sur le Marché. Délivrée par l'ANPP, conditionne la commercialisation de tout médicament en Algérie (18–36 mois)." },
  { term: 'ANPP',      def: "Agence Nationale des Produits Pharmaceutiques. Autorité réglementaire algérienne pour l'enregistrement et la surveillance des médicaments." },
  { term: 'API',       def: "Active Pharmaceutical Ingredient (Principe Actif). Molécule responsable de l'effet thérapeutique." },
  { term: 'BPD',       def: "Bonnes Pratiques de Distribution. Normes encadrant le stockage, le transport et la traçabilité des médicaments." },
  { term: 'BPF / GMP', def: "Bonnes Pratiques de Fabrication. Normes internationales régissant la qualité de fabrication des médicaments." },
  { term: 'BU',        def: "Business Unit. Unité stratégique thématique (Cardio, SNC, Urologie, Diabéto)." },
  { term: 'CRM',       def: "Customer Relationship Management. Outil de gestion de la relation client utilisé par la D.O.C." },
  { term: 'D.O.C',     def: "Direction des Opérations Commerciales. Direction hôte de notre stage, organisée en Front Office et Back Office." },
  { term: 'DN',        def: "Directeur National. Responsable de l'ensemble de la force de vente terrain — M. Smail Merzeg." },
  { term: 'DP',        def: "Dossier de Paiement. Document administratif pour toute remise commerciale, transmis au service Finance." },
  { term: 'DR',        def: "Directeur Régional. Responsable d'une zone géographique (Est, Centre ou Ouest)." },
  { term: 'FIFO',      def: "First In, First Out. Méthode de gestion des stocks réduisant le risque de péremption." },
  { term: 'KAM',       def: "Key Account Manager. Interface stratégique entre la D.O.C et les grossistes-répartiteurs partenaires." },
  { term: 'R&D',       def: "Recherche & Développement. Chez Beker, entièrement internalisé — indépendance technologique totale." },
  { term: 'Sell-in',   def: "Flux de vente de Beker vers le grossiste agréé. Indicateur de performance D.O.C." },
  { term: 'Sell-out',  def: "Flux de vente du grossiste vers la pharmacie. Indicateur de la demande réelle du marché." },
  { term: 'UAD',       def: "Unité d'Action Délégué. Méthode de couverture terrain en binôme (superviseur + délégué). ~210 visites/zone." },
  { term: 'UG',        def: "Unités Gratuites. Médicaments offerts dans le cadre d'opérations promotionnelles aux pharmacies." },
  { term: 'VM',        def: "Visiteur Médical. Délégué qui promeut les produits Beker auprès des médecins prescripteurs." },
  { term: 'VP',        def: "Visiteur Pharmacie. Délégué qui négocie directement avec les pharmaciens." },
];

export const NAV_LINKS = [
  { to: '/',           label: 'Accueil' },
  { to: '/marche',     label: 'Marché' },
  { to: '/identite',   label: 'Identité' },
  { to: '/doc',        label: 'D.O.C' },
  { to: '/produits',   label: 'Produits' },
  { to: '/bilan',      label: 'Bilan' },
  { to: '/glossaire',  label: 'Glossaire' },
];
