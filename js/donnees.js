
// =========================================================
// CartoDrone — donnees.js
// Données du sol et besoins des cultures
// =========================================================

// ===== ANALYSE DU SOL =====

const analyseSol = {
  parcelle: null,
  surfaceHa: null,
  profondeurCm: null,
  densiteApparente: null,
  ph: null,
  azote: null,
  phosphore: null,
  potassium: null,
  matiereOrganique: null,
  texture: null
};

// ===== BESOINS DES CULTURES =====

const besoinsCultures = [
  {
  id: "mais",
  nom: "Maïs",
  nomScientifique: "Zea mays",
  rendementVise: 4,
  phMin: 5.5,
  phMax: 7.5,
  azote: 100,
  phosphore: 40,
  potassium: 70,
  matiereOrganiqueMin: 2,
  textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"],
  aVerifier: true,
  source: "Valeurs indicatives du modèle du coach, à vérifier",
  image: "../images/mais.jpg"
},
  {
  id: "manioc",
  nom: "Manioc",
  nomScientifique: "Manihot esculenta",
  rendementVise: 25,
  phMin: null,
  phMax: null,
  azote: 30,
  phosphore: 54,
  potassium: 54,
  matiereOrganiqueMin: null,
  textures: [],
  aVerifier: true,
  source: "Programme NPK 10-18-18 CNRA/IFDC à confirmer",
  image: "../images/manioc.jpg"
},
  {
    id: "tomate",
    nom: "Tomate",
    nomScientifique: "Solanum lycopersicum",
    rendementVise: null,
    phMin: null,
    phMax: null,
    azote: null,
    phosphore: null,
    potassium: null,
    matiereOrganiqueMin: null,
    textures: [],
    aVerifier: true,
    source: "À compléter après validation agronomique",
     image: "../images/tomate.jpg"
  },
  {
    id: "banane-plantain",
    nom: "Banane plantain",
    nomScientifique: "Musa spp.",
    rendementVise: null,
    phMin: null,
    phMax: null,
    azote: null,
    phosphore: null,
    potassium: null,
    matiereOrganiqueMin: null,
    textures: [],
    aVerifier: true,
    source: "Fiche technique CNRA à confirmer",
     image: "../images/banane.jpg"
  },
  {
    id: "gombo",
    nom: "Gombo",
    nomScientifique: "Abelmoschus esculentus",
    rendementVise: null,
    phMin: null,
    phMax: null,
    azote: 117,
    phosphore: 45,
    potassium: 45,
    matiereOrganiqueMin: null,
    textures: [],
    aVerifier: true,
    source: "Programme de fertilisation issu d'un essai à Bouaké, à confirmer",
     image: "../images/gombo.jpg"
  }
];
