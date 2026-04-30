const services = [
  // FISCALITÉ & PAIEMENTS
  {
    category: "Fiscalité & Paiements",
    icon: "fa-solid fa-file-invoice-dollar",
    name: "eSINTAX",
    url: "https://esintax.bf",
    desc: "Télédéclaration et paiement de tous les impôts (TVA, IS, IR) via mobile money ou banque.",
  },
  {
    category: "Fiscalité & Paiements",
    icon: "fa-solid fa-stamp",
    name: "eTIMBRE",
    url: "https://etimbre.dgi.bf",
    desc: "Achat en ligne du timbre fiscal pour tout document administratif.",
  },
  {
    category: "Fiscalité & Paiements",
    icon: "fa-solid fa-money-bill-transfer",
    name: "FASO ARZEKA",
    url: "https://fasoarzeka.bf",
    desc: "Paiement centralisé des taxes, factures et contributions aux administrations.",
  },
  {
    category: "Fiscalité & Paiements",
    icon: "fa-solid fa-gavel",
    name: "SyLEP",
    url: "https://ventes-encheres.finances.bf",
    desc: "Ventes aux enchères de biens de l'État en ligne (matériel, véhicules).",
  },
  {
    category: "Fiscalité & Paiements",
    icon: "fa-solid fa-file-contract",
    name: "e-Bulletin de paie",
    url: "https://ebulletin.finances.bf",
    desc: "Consultation et téléchargement des bulletins de salaire par les agents publics.",
  },

  // JUSTICE & DOCUMENTS LÉGAUX
  {
    category: "Justice & Légal",
    icon: "fa-solid fa-scale-balanced",
    name: "e-Casier Judiciaire",
    url: "https://ecasier-judiciaire.gov.bf",
    desc: "Demande et téléchargement du bulletin N°3 du casier judiciaire.",
  },
  {
    category: "Justice & Légal",
    icon: "fa-solid fa-handcuffs",
    name: "Justice Pénale en ligne",
    url: "https://justice-penale.gov.bf",
    desc: "Dépôt et suivi de plaintes pénales en ligne.",
  },
  {
    category: "Justice & Légal",
    icon: "fa-solid fa-id-badge",
    name: "e-Permis de Communiquer",
    url: "https://e-permis-communiquer.gov.bf",
    desc: "Demande en ligne de permis de visite à un détenu en maison d'arrêt.",
  },
  {
    category: "Justice & Légal",
    icon: "fa-solid fa-building-columns",
    name: "e-Actes RCCM",
    url: "https://e-actes-rccm.gov.bf",
    desc: "Obtention en ligne des actes du Registre du Commerce (extrait, non-faillite).",
  },
  {
    category: "Justice & Légal",
    icon: "fa-solid fa-magnifying-glass-chart",
    name: "Fichier National RCCM",
    url: "https://fichiernationalrccm.bf",
    desc: "Consultation, recherche et vérification des entreprises immatriculées.",
  },

  // ENTREPRISES & COMMERCE
  {
    category: "Entreprises",
    icon: "fa-solid fa-briefcase",
    name: "CEFORE",
    url: "https://creerentreprise.me.bf",
    desc: "Formalités de création, modification et fermeture d'entreprise (guichet unique).",
  },
  {
    category: "Entreprises",
    icon: "fa-solid fa-chart-line",
    name: "BusinessProcédures BF",
    url: "https://businessprocedures.bf",
    desc: "Procédures et formalités pour entreprises et investisseurs.",
  },
  {
    category: "Entreprises",
    icon: "fa-solid fa-file-signature",
    name: "DGCMEF (eBurkindi)",
    url: "https://www.dgcmef.gov.bf",
    desc: "Gestion dématérialisée des marchés publics et engagements financiers de l'État.",
  },
  {
    category: "Entreprises",
    icon: "fa-solid fa-helmet-safety",
    name: "e-Agréments Mines",
    url: "https://e-agrements.memc.gov.bf",
    desc: "Dépôt et suivi des demandes d'agréments dans les secteurs minier et énergétique.",
  },
  {
    category: "Entreprises",
    icon: "fa-solid fa-masks-theater",
    name: "E-Services Culture",
    url: "https://eservices-mccat.gov.bf",
    desc: "Autorisations culturelles, touristiques et audiovisuelles en ligne.",
  },

  // ENSEIGNEMENT SUPÉRIEUR
  {
    category: "Enseignement",
    icon: "fa-solid fa-graduation-cap",
    name: "CampusFaso",
    url: "https://www.campusfaso.bf",
    desc: "Inscription, orientation et paiement des frais pour bacheliers.",
  },
  {
    category: "Enseignement",
    icon: "fa-solid fa-bed",
    name: "CampusFaso Hébergement",
    url: "https://hebergement.campusfaso.bf",
    desc: "Demande de logement dans les cités universitaires.",
  },
  {
    category: "Enseignement",
    icon: "fa-solid fa-piggy-bank",
    name: "FONER",
    url: "https://www.foner.bf",
    desc: "Dépôt de dossier aide financière et prêt d'études.",
  },
  {
    category: "Enseignement",
    icon: "fa-solid fa-hand-holding-dollar",
    name: "FOSER",
    url: "https://foser.bf",
    desc: "Plateforme complémentaire FONER pour allocations et prêts étudiants.",
  },

  // EMPLOI & FONCTION PUBLIQUE
  {
    category: "Emploi & FP",
    icon: "fa-solid fa-user-tie",
    name: "e-Concours",
    url: "https://www.econcours.gov.bf",
    desc: "Inscription en ligne aux concours directs de la fonction publique.",
  },
  {
    category: "Emploi & FP",
    icon: "fa-solid fa-user-graduate",
    name: "e-Concours Pro",
    url: "https://www.econcours-pro.gov.bf",
    desc: "Inscription aux concours professionnels de la fonction publique.",
  },
  {
    category: "Emploi & FP",
    icon: "fa-solid fa-address-book",
    name: "ANPE - Recrutement",
    url: "https://recrutement.anpe.gov.bf",
    desc: "Dépôt de candidatures pour offres d'emploi gérées par l'État.",
  },
  {
    category: "Emploi & FP",
    icon: "fa-solid fa-id-card",
    name: "ANPE - Carte demandeur",
    url: "https://cartedetravail.anpe.gov.bf",
    desc: "Demande en ligne de la carte de travail (obligatoire pour postuler).",
  },
  {
    category: "Emploi & FP",
    icon: "fa-solid fa-person-cane",
    name: "PRISCA",
    url: "http://maretraite.gov.bf",
    desc: "Dépôt et suivi en ligne des dossiers de mise à la retraite.",
  },
  {
    category: "Emploi & FP",
    icon: "fa-solid fa-car",
    name: "Plateforme Jeunesse",
    url: "https://www.plateforme.jeunesse.gov.bf",
    desc: "Inscription à l'Opération Permis de Conduire et services jeunesse.",
  },

  // VISA & IMMIGRATION
  {
    category: "Visa & Immigration",
    icon: "fa-solid fa-passport",
    name: "e-Visa Informations",
    url: "https://www.visaburkina.bf",
    desc: "Informations, types de visa, procédure et tarifs.",
  },
  {
    category: "Visa & Immigration",
    icon: "fa-solid fa-plane-arrival",
    name: "e-Visa Demande",
    url: "https://applicant.visaburkina.bf",
    desc: "Dépôt du dossier de demande de visa électronique en ligne.",
  },

  // DROIT & PUBLICATIONS
  {
    category: "Droit & Publications",
    icon: "fa-solid fa-book-open",
    name: "LégiBurkina",
    url: "https://www.legiburkina.gov.bf",
    desc: "Consultation gratuite des lois, décrets et textes réglementaires.",
  },
  {
    category: "Droit & Publications",
    icon: "fa-solid fa-newspaper",
    name: "JOBF",
    url: "https://www.jobf.gov.bf",
    desc: "Consultation et insertion au Journal Officiel du Burkina Faso.",
  },

  // PORTAILS CENTRAUX
  {
    category: "Portails Centraux",
    icon: "fa-solid fa-landmark-dome",
    name: "Service Public BF",
    url: "https://servicepublic.gov.bf",
    desc: "Hub central et point d'entrée unique de tous les e-services et procédures.",
  },
];
