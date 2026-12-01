/**
 * ============================================================
 *  CONFIGURATION DU SITE — Centre Évangélique Cité de la Destinée
 * ============================================================
 *  Modifiez UNIQUEMENT ce fichier pour mettre à jour les
 *  informations pratiques du site (horaires, contacts, dons,
 *  événements). Laissez une valeur vide ("") si elle est inconnue :
 *  le site s'adapte automatiquement.
 *
 *  "aConfirmer: true" affiche la mention « à confirmer » à côté
 *  d'un horaire. Passez-la à false une fois l'horaire vérifié.
 * ============================================================
 */
window.CITE = {
  nom: "Centre Évangélique Cité de la Destinée",

  // --- Contacts (laisser "" si inconnu) ---
  telephone: "",            // ex. "+243 81 000 0000"
  whatsapp: "",             // chiffres uniquement, ex. "243810000000"
  email: "",                // ex. "contact@citedeladestinee.org"
  facebook: "https://www.facebook.com/search/top?q=Cit%C3%A9%20Dela%20Destin%C3%A9e",
  youtube: "",

  // --- Adresse ---
  adresse: "",              // ex. "N° 12, avenue …, quartier …"
  commune: "Kinshasa",      // ex. "Ngaliema, Kinshasa"
  pays: "République démocratique du Congo",

  // --- Programme hebdomadaire ---
  programme: [
    { jour: "Dimanche", titre: "Culte d'adoration", heure: "09h00 – 12h00", note: "Louange, Parole et communion fraternelle", icone: "sun", aConfirmer: true },
    { jour: "Mardi", titre: "Prière & intercession", heure: "17h00 – 19h00", note: "Un temps pour porter ensemble les besoins de l'Église et de la nation", icone: "flame", aConfirmer: true },
    { jour: "Jeudi", titre: "Étude biblique", heure: "17h00 – 19h00", note: "Approfondir la Parole, grandir dans la foi", icone: "book", aConfirmer: true },
    { jour: "Samedi", titre: "Jeunesse & répétitions", heure: "15h00 – 18h00", note: "Rencontre des jeunes et répétition de la louange", icone: "music", aConfirmer: true }
  ],

  // --- Événements à venir (date au format AAAA-MM-JJ) ---
  // Les événements passés sont masqués automatiquement.
  evenements: [
    // { date: "2026-12-24", titre: "Veillée de Noël", heure: "20h00", lieu: "Au temple", description: "Louange, Parole et célébration de la naissance du Sauveur." },
    // { date: "2026-12-31", titre: "Culte de fin d'année", heure: "21h00", lieu: "Au temple", description: "Rendre grâce pour l'année écoulée et consacrer la nouvelle." }
  ],

  // --- Dons & offrandes ---
  dons: [
    // { moyen: "M-Pesa", numero: "+243 81 000 0000", titulaire: "Cité de la Destinée" },
    // { moyen: "Orange Money", numero: "+243 89 000 0000", titulaire: "Cité de la Destinée" },
    // { moyen: "Airtel Money", numero: "+243 99 000 0000", titulaire: "Cité de la Destinée" }
  ]
};
