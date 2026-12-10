
// ==========================================
// STAGEFINDER - API LOCALE
// ==========================================

const OFFRES = [
  // INFORMATIQUE
  {
    id: 1,
    titre: "Stagiaire Développeur Web",
    entreprise: "TechMaroc",
    ville: "Casablanca",
    filiere: "Informatique",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["HTML", "CSS", "JavaScript", "React"],
    description: "Participation au développement de sites web et d'interfaces utilisateur."
  },
  {
    id: 2,
    titre: "Développeur Full Stack",
    entreprise: "Digital Solutions",
    ville: "Rabat",
    filiere: "Informatique",
    duree: "4 mois",
    type: "Hybride",
    competences: ["React", "Node.js", "SQL", "Git"],
    description: "Développement frontend et backend d'applications web."
  },
  {
    id: 3,
    titre: "Développeur Mobile",
    entreprise: "Mobile Factory",
    ville: "Casablanca",
    filiere: "Informatique",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["React Native", "JavaScript", "API"],
    description: "Création et amélioration d'applications mobiles."
  },
  {
    id: 4,
    titre: "Stagiaire Intelligence Artificielle",
    entreprise: "AI Morocco",
    ville: "Rabat",
    filiere: "Informatique",
    duree: "4 mois",
    type: "Hybride",
    competences: ["Python", "Machine Learning", "SQL"],
    description: "Participation à des projets d'analyse de données et d'intelligence artificielle."
  },
  {
    id: 5,
    titre: "Stagiaire Cybersécurité",
    entreprise: "SecureNet",
    ville: "Casablanca",
    filiere: "Informatique",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Linux", "Réseaux", "Sécurité"],
    description: "Découverte des pratiques de sécurité informatique."
  },
  {
    id: 6,
    titre: "Technicien Réseaux",
    entreprise: "NetPro",
    ville: "Tanger",
    filiere: "Informatique",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["TCP/IP", "Cisco", "Windows"],
    description: "Installation, configuration et maintenance des réseaux."
  },
  {
    id: 7,
    titre: "Développeur PHP",
    entreprise: "Web Innov",
    ville: "Fès",
    filiere: "Informatique",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["PHP", "MySQL", "JavaScript"],
    description: "Création de fonctionnalités web et gestion des bases de données."
  },
  {
    id: 8,
    titre: "Technicien Support Informatique",
    entreprise: "HelpDesk Maroc",
    ville: "Marrakech",
    filiere: "Informatique",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Windows", "Réseaux", "Maintenance"],
    description: "Assistance aux utilisateurs et résolution des incidents informatiques."
  },

  // GESTION ET COMPTABILITE
  {
    id: 9,
    titre: "Stagiaire Comptable",
    entreprise: "Atlas Comptabilité",
    ville: "Casablanca",
    filiere: "Gestion et Comptabilité",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Excel", "Comptabilité", "Saisie"],
    description: "Participation à la saisie comptable et au classement des documents."
  },
  {
    id: 10,
    titre: "Assistant en Gestion",
    entreprise: "Maroc Gestion",
    ville: "Rabat",
    filiere: "Gestion et Comptabilité",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Excel", "Organisation", "Gestion"],
    description: "Assistance dans le suivi administratif et la gestion quotidienne."
  },
  {
    id: 11,
    titre: "Stagiaire Ressources Humaines",
    entreprise: "People First",
    ville: "Tanger",
    filiere: "Gestion et Comptabilité",
    duree: "3 mois",
    type: "Hybride",
    competences: ["Recrutement", "Excel", "Communication"],
    description: "Participation au recrutement et au suivi des dossiers du personnel."
  },
  {
    id: 12,
    titre: "Assistant Finance",
    entreprise: "Finance Plus",
    ville: "Agadir",
    filiere: "Gestion et Comptabilité",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Excel", "Finance", "Analyse"],
    description: "Préparation des tableaux de suivi financier."
  },

  // COMMERCE ET MARKETING
  {
    id: 13,
    titre: "Stagiaire Marketing Digital",
    entreprise: "Media Boost",
    ville: "Casablanca",
    filiere: "Commerce et Marketing",
    duree: "3 mois",
    type: "Hybride",
    competences: ["SEO", "Réseaux sociaux", "Canva"],
    description: "Participation aux campagnes marketing et à la stratégie digitale."
  },
  {
    id: 14,
    titre: "Assistant Commercial",
    entreprise: "Commercia Maroc",
    ville: "Meknès",
    filiere: "Commerce et Marketing",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Vente", "Communication", "Excel"],
    description: "Suivi des clients et préparation des offres commerciales."
  },
  {
    id: 15,
    titre: "Community Manager",
    entreprise: "Social Wave",
    ville: "Marrakech",
    filiere: "Commerce et Marketing",
    duree: "3 mois",
    type: "Hybride",
    competences: ["Instagram", "Facebook", "Contenu"],
    description: "Animation des réseaux sociaux et création de publications."
  },
  {
    id: 16,
    titre: "Assistant E-commerce",
    entreprise: "ShopOnline",
    ville: "Rabat",
    filiere: "Commerce et Marketing",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["E-commerce", "Excel", "Service client"],
    description: "Gestion du catalogue produits et suivi des commandes."
  },
  {
    id: 17,
    titre: "Stagiaire Études de Marché",
    entreprise: "Market Insight",
    ville: "Tanger",
    filiere: "Commerce et Marketing",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Enquêtes", "Excel", "Analyse"],
    description: "Collecte et analyse des données relatives aux marchés."
  },

  // DESIGN ET AUDIOVISUEL
  {
    id: 18,
    titre: "UI/UX Designer",
    entreprise: "Pixel Studio",
    ville: "Casablanca",
    filiere: "Design et Audiovisuel",
    duree: "3 mois",
    type: "Hybride",
    competences: ["Figma", "Wireframes", "Prototypage"],
    description: "Conception de maquettes et amélioration de l'expérience utilisateur."
  },
  {
    id: 19,
    titre: "Graphiste Junior",
    entreprise: "Créa Design",
    ville: "Rabat",
    filiere: "Design et Audiovisuel",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Photoshop", "Illustrator", "Canva"],
    description: "Création de visuels numériques et imprimés."
  },
  {
    id: 20,
    titre: "Monteur Vidéo",
    entreprise: "Vision Media",
    ville: "Marrakech",
    filiere: "Design et Audiovisuel",
    duree: "3 mois",
    type: "Hybride",
    competences: ["Premiere Pro", "Montage", "Créativité"],
    description: "Montage de vidéos promotionnelles et de contenus numériques."
  },

  // GENIE CIVIL ET INDUSTRIE
  {
    id: 21,
    titre: "Stagiaire Génie Civil",
    entreprise: "Bâtiment Pro",
    ville: "Casablanca",
    filiere: "Génie Civil et Industrie",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["AutoCAD", "Plans", "BTP"],
    description: "Participation au suivi de chantier et à la préparation des plans."
  },
  {
    id: 22,
    titre: "Technicien en Électricité",
    entreprise: "Electro Maroc",
    ville: "Fès",
    filiere: "Génie Civil et Industrie",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Électricité", "Maintenance", "Sécurité"],
    description: "Assistance à la maintenance des installations électriques."
  },
  {
    id: 23,
    titre: "Stagiaire Électromécanique",
    entreprise: "IndusTech",
    ville: "Tanger",
    filiere: "Génie Civil et Industrie",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Mécanique", "Électricité", "Diagnostic"],
    description: "Découverte des équipements industriels et de leur maintenance."
  },
  {
    id: 24,
    titre: "Maintenance Industrielle",
    entreprise: "Usine Moderne",
    ville: "Kénitra",
    filiere: "Génie Civil et Industrie",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Maintenance", "Diagnostic", "Sécurité"],
    description: "Participation au contrôle et à l'entretien des équipements."
  },

  // LOGISTIQUE ET TRANSPORT
  {
    id: 25,
    titre: "Stagiaire Logistique",
    entreprise: "LogiTrans",
    ville: "Casablanca",
    filiere: "Logistique et Transport",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Excel", "Stock", "Organisation"],
    description: "Suivi des stocks et préparation des commandes."
  },
  {
    id: 26,
    titre: "Assistant Supply Chain",
    entreprise: "Global Supply",
    ville: "Tanger",
    filiere: "Logistique et Transport",
    duree: "3 mois",
    type: "Hybride",
    competences: ["Approvisionnement", "Excel", "Planification"],
    description: "Assistance à la planification des approvisionnements."
  },
  {
    id: 27,
    titre: "Assistant Transport",
    entreprise: "Transport Express",
    ville: "Agadir",
    filiere: "Logistique et Transport",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Organisation", "Planification", "Excel"],
    description: "Suivi des livraisons et organisation des opérations de transport."
  },

  // TOURISME ET HOTELLERIE
  {
    id: 28,
    titre: "Stagiaire Réceptionniste",
    entreprise: "Hôtel Horizon",
    ville: "Marrakech",
    filiere: "Tourisme et Hôtellerie",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Français", "Anglais", "Accueil"],
    description: "Accueil des clients et assistance à la réception."
  },
  {
    id: 29,
    titre: "Assistant Agence de Voyage",
    entreprise: "Voyage Monde",
    ville: "Agadir",
    filiere: "Tourisme et Hôtellerie",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Communication", "Organisation", "Bureautique"],
    description: "Préparation des séjours et suivi des réservations."
  },
  {
    id: 30,
    titre: "Stagiaire Restauration",
    entreprise: "Saveurs du Maroc",
    ville: "Fès",
    filiere: "Tourisme et Hôtellerie",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Accueil", "Service", "Travail en équipe"],
    description: "Découverte des activités de service et de restauration."
  },

  // ADMINISTRATION ET DROIT
  {
    id: 31,
    titre: "Assistant Administratif",
    entreprise: "Admin Services",
    ville: "Mohammedia",
    filiere: "Administration et Droit",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Word", "Excel", "Classement"],
    description: "Gestion documentaire et préparation des dossiers administratifs."
  },
  {
    id: 32,
    titre: "Stagiaire Secrétariat",
    entreprise: "Bureau Conseil",
    ville: "Casablanca",
    filiere: "Administration et Droit",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Word", "Communication", "Organisation"],
    description: "Gestion des rendez-vous, courriers et documents."
  },
  {
    id: 33,
    titre: "Assistant Juridique",
    entreprise: "Cabinet Conseil",
    ville: "Rabat",
    filiere: "Administration et Droit",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Droit", "Rédaction", "Recherche"],
    description: "Assistance à la préparation de documents juridiques."
  },

  // AGRICULTURE ET ENVIRONNEMENT
  {
    id: 34,
    titre: "Stagiaire Agronomie",
    entreprise: "Agri Maroc",
    ville: "Meknès",
    filiere: "Agriculture et Environnement",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Agronomie", "Observation", "Analyse"],
    description: "Participation au suivi des cultures et aux activités agricoles."
  },
  {
    id: 35,
    titre: "Assistant Environnement",
    entreprise: "Eco Solutions",
    ville: "Agadir",
    filiere: "Agriculture et Environnement",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Environnement", "Analyse", "Sensibilisation"],
    description: "Participation au suivi environnemental et à la sensibilisation."
  },

  // DATA ET STATISTIQUES
  {
    id: 36,
    titre: "Stagiaire Analyse de Données",
    entreprise: "Data Maroc",
    ville: "Casablanca",
    filiere: "Data et Statistiques",
    duree: "3 mois",
    type: "Hybride",
    competences: ["Excel", "SQL", "Python"],
    description: "Préparation des données et création de tableaux de bord."
  },

  // SERVICE CLIENT
  {
    id: 37,
    titre: "Assistant Service Client",
    entreprise: "Client Plus",
    ville: "Rabat",
    filiere: "Service Client",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Communication", "Français", "Écoute"],
    description: "Réponse aux demandes clients et suivi des réclamations."
  },

  // QUALITE ET PRODUCTION
  {
    id: 38,
    titre: "Stagiaire Qualité",
    entreprise: "Qualité Industrie",
    ville: "Kénitra",
    filiere: "Qualité et Production",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Contrôle qualité", "Excel", "Organisation"],
    description: "Suivi des procédures qualité et préparation des rapports."
  },

  // ACHATS ET APPROVISIONNEMENT
  {
    id: 39,
    titre: "Assistant Achats",
    entreprise: "Achats Pro",
    ville: "Mohammedia",
    filiere: "Logistique et Transport",
    duree: "2 mois",
    type: "Présentiel",
    competences: ["Excel", "Négociation", "Organisation"],
    description: "Suivi des commandes fournisseurs et demandes de prix."
  },

  // COMPTABILITE ET PAIE
  {
    id: 40,
    titre: "Stagiaire Comptabilité et Paie",
    entreprise: "Gestion Plus",
    ville: "Tanger",
    filiere: "Gestion et Comptabilité",
    duree: "3 mois",
    type: "Présentiel",
    competences: ["Comptabilité", "Paie", "Excel"],
    description: "Découverte du traitement des éléments de paie et du suivi comptable."
  }
];

// ==========================================
// RECUPERER LES OFFRES
// ==========================================

export function obtenirOffres() {
  return OFFRES;
}

// ==========================================
// RECUPERER LES CANDIDATURES
// ==========================================

export function obtenirCandidatures() {
  try {
    const data = localStorage.getItem("candidatures");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Erreur de lecture :", error);
    return [];
  }
}

// ==========================================
// SAUVEGARDER LES CANDIDATURES
// ==========================================

export function sauvegarderCandidatures(candidatures) {
  try {
    localStorage.setItem(
      "candidatures",
      JSON.stringify(candidatures)
    );
  } catch (error) {
    console.error("Erreur de sauvegarde :", error);
  }
}
