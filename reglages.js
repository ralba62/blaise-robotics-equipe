/* ==========================================================
   Notre équipe — Blaise Robotics 2026-2027
   RÉGLAGES (c'est ici que le professeur modifie)
   ----------------------------------------------------------
   - roles      : les rôles proposés (ne changez pas les "id" en cours
                  d'année, sinon les sauvegardes des élèves ne les retrouvent plus)
   - quiz       : questions du mini-quiz d'orientation ; chaque réponse
                  donne 1 point aux rôles listés dans "r"
   - oral       : les parties du dossier présentées à l'oral (durées en secondes,
                  "roles" = qui présente, dans l'ordre de priorité)
   - mots, prefixes, suffixes, modeles : l'atelier « Trouver un nom »
   - devises    : exemples de devises
   Attention aux guillemets et aux virgules.
   ========================================================== */

window.EQ_DATA = {
  titre: "Notre équipe",
  edition: "Blaise Robotics · Édition 5.0 · 2026-2027",
  lienRetour: "../../concours.html",   // lien « ← Site » (à adapter une fois en ligne)
  maxMembres: 5,                         // règlement : 5 élèves maximum
  maxRolesPrincipaux: 2,                 // au-delà : alerte « charge trop lourde »
  dureeOral: 300,                        // 5 minutes

  roles: [
    { id: "chef", nom: "Chef d'équipe", icone: "🧭", couleur: "#0B3C8C",
      missions: [
        "Coordonner le travail de l'équipe et répartir les tâches",
        "Tenir le planning jusqu'à la finale",
        "Faire le lien avec le professeur",
        "Organiser l'oral : ordre de passage, répétitions, chrono des 5 minutes"
      ],
      livrables: ["Le planning de l'équipe", "Le plan de l'oral"],
      pourToi: ["tu es organisé·e", "tu aimes motiver les autres", "tu sais écouter, puis trancher"],
      epreuves: ["Toutes les épreuves", "Présentation orale"],
      extrait: "Chaque équipe pourra désigner un responsable qui aura pour tâche de gérer les différentes activités au sein de son équipe." },

    { id: "vitesse", nom: "Programmeur·se vitesse", icone: "⚡", couleur: "#C62828",
      missions: [
        "Écrire l'algorithme de l'épreuve de vitesse : suivre la ligne, contourner les obstacles, s'arrêter seul en fin de piste",
        "Optimiser le programme avec des variables et des sous-programmes",
        "Réaliser et chronométrer les essais sur la piste, noter les résultats"
      ],
      livrables: ["Le programme mBlock 5", "L'algorithme (pour le dossier)", "Le tableau des essais chronométrés"],
      pourToi: ["tu aimes la logique", "tu es patient·e et précis·e", "tu aimes améliorer ton travail jusqu'à ce qu'il soit parfait"],
      epreuves: ["Épreuve de vitesse", "Présentation (algorithme)"],
      extrait: "Le programme du robot sera présenté face à un jury qui portera une attention particulière à son optimisation." },

    { id: "defis", nom: "Programmeur·se défis", icone: "🧩", couleur: "#6A4C93",
      missions: [
        "S'entraîner sur les mini-défis du site du concours",
        "Maîtriser les 7 éléments du mBot : moteurs, bouton, ultrasons, suiveur de ligne, capteur de luminosité, LEDs, buzzer",
        "Aider les autres à comprendre les capteurs et les actionneurs"
      ],
      livrables: ["Les programmes des mini-défis", "Une fiche mémo des modules du mBot"],
      pourToi: ["tu aimes les énigmes et les casse-têtes", "tu apprends vite", "tu n'as pas peur de te tromper pour réessayer"],
      epreuves: ["Défis de programmation", "Présentation (exemple de robotique)"],
      extrait: "Chaque équipe devra résoudre des défis de programmation du mBot, de difficulté croissante." },

    { id: "design", nom: "Designer", icone: "🎨", couleur: "#C2185B",
      missions: [
        "Créer le logo et la charte graphique de l'équipe (couleurs, police)",
        "Réaliser le support de présentation avec LibreOffice Impress ou Canva",
        "Exporter le support en PDF et le copier sur une clé USB (pas d'internet le jour de la finale)"
      ],
      livrables: ["Le logo", "Le diaporama", "Le PDF sur clé USB"],
      pourToi: ["tu as l'œil pour les couleurs et la mise en page", "tu aimes dessiner", "tu es créatif·ve"],
      epreuves: ["Identité de l'équipe (nom + logo)", "Présentation orale (support)"],
      extrait: "Les équipes devront avoir un nom et un logo (en lien avec le déroulement du concours)." },

    { id: "cao", nom: "Concepteur·rice CAO (SUMO)", icone: "📐", couleur: "#2E7D32",
      missions: [
        "Imaginer le dispositif qui permettra au mBot de pousser le robot adverse",
        "Le modéliser sur un logiciel de CAO",
        "Le fabriquer au collège ou au FabLab, avec des matériaux recyclés ou récupérés",
        "Vérifier : pas de moteur, pas de kit du commerce, montage et démontage faciles, robot équipé tenant dans une boîte A4"
      ],
      livrables: ["Le fichier de CAO", "Le dispositif SUMO fabriqué"],
      pourToi: ["tu aimes imaginer des objets", "tu aimes bricoler, mesurer, assembler", "tu te repères bien dans l'espace"],
      epreuves: ["SUMO (dispositif)", "Présentation (modélisation)"],
      extrait: "Le dispositif doit permettre au mBot, une fois installé, de tenir dans une boîte de format A4." },

    { id: "pilote", nom: "Pilote-testeur·se (SUMO)", icone: "🎮", couleur: "#E65100",
      missions: [
        "Piloter le mBot en Bluetooth pendant les combats de 3 minutes",
        "Tester le dispositif SUMO et proposer des améliorations au concepteur",
        "Mettre au point une stratégie de combat (départ côte à côte)",
        "Entretenir le robot et les batteries, faire les réparations au stand"
      ],
      livrables: ["La fiche stratégie SUMO", "Le carnet des tests"],
      pourToi: ["tu gardes ton calme sous pression", "tu aimes la compétition", "tu as de bons réflexes"],
      epreuves: ["SUMO (combats)", "Contrôle technique du robot"],
      extrait: "Des objets sont placés sur une piste circulaire. Les robots pilotés à distance s'affrontent deux à deux." },

    { id: "redac", nom: "Rédacteur·rice du dossier", icone: "📝", couleur: "#00838F",
      missions: [
        "Tenir le carnet de bord de l'équipe à chaque séance",
        "Rassembler les 6 parties obligatoires du dossier de projet",
        "Rédiger la chaîne d'information et la chaîne d'énergie du mBot",
        "Relire et vérifier que rien ne manque"
      ],
      livrables: ["Le carnet de bord", "Le dossier de projet complet"],
      pourToi: ["tu écris bien", "tu aimes résumer et organiser les idées", "tu es rigoureux·se"],
      epreuves: ["Présentation orale (dossier de projet)"],
      extrait: "Le dossier de projet devra comporter au minimum : présentation de l'équipe, organisation du travail et rôles, chaîne d'information et chaîne d'énergie du mBot, algorithme de l'épreuve de vitesse, dispositif SUMO et sa modélisation, exemple concret de la robotique." }
  ],

  /* Parties du dossier de projet présentées à l'oral (5 minutes en tout) */
  oral: [
    { titre: "Présentation de l'équipe (nom, logo, devise)", duree: 40, roles: ["design", "chef"] },
    { titre: "Organisation du travail et rôles",              duree: 40, roles: ["chef"] },
    { titre: "Chaîne d'information et chaîne d'énergie du mBot", duree: 60, roles: ["redac", "defis"] },
    { titre: "Algorithme de l'épreuve de vitesse",            duree: 60, roles: ["vitesse"] },
    { titre: "Dispositif SUMO et sa modélisation",            duree: 60, roles: ["cao", "pilote"] },
    { titre: "Exemple concret de la robotique",               duree: 40, roles: ["defis", "redac"] }
  ],

  /* Mini-quiz d'orientation : chaque réponse donne 1 point aux rôles de "r" */
  quiz: [
    { q: "En groupe, tu es plutôt celui ou celle qui…", rep: [
      { t: "organise et répartit le travail", r: ["chef"] },
      { t: "propose des idées originales et dessine", r: ["design"] },
      { t: "prend des notes et fait le résumé", r: ["redac"] },
      { t: "essaie tout de suite pour voir si ça marche", r: ["pilote"] } ] },
    { q: "Ton programme ne marche pas. Tu…", rep: [
      { t: "cherches l'erreur bloc par bloc jusqu'à trouver", r: ["vitesse"] },
      { t: "trouves ça amusant : c'est une énigme à résoudre", r: ["defis"] },
      { t: "fais plusieurs essais et notes ce qui change", r: ["pilote"] },
      { t: "demandes qui peut aider et répartis les recherches", r: ["chef"] } ] },
    { q: "En technologie, ce que tu préfères…", rep: [
      { t: "programmer", r: ["vitesse", "defis"] },
      { t: "modéliser en 3D", r: ["cao"] },
      { t: "fabriquer et bricoler", r: ["cao", "pilote"] },
      { t: "créer un diaporama ou une affiche", r: ["design"] } ] },
    { q: "Le jour de la finale, tu te vois…", rep: [
      { t: "piloter le robot pendant les combats SUMO", r: ["pilote"] },
      { t: "régler le programme avant l'essai chronométré", r: ["vitesse"] },
      { t: "résoudre les défis le plus vite possible", r: ["defis"] },
      { t: "présenter l'équipe au jury", r: ["chef", "redac"] } ] },
    { q: "Tu es à l'aise pour…", rep: [
      { t: "écrire un texte clair et sans fautes", r: ["redac"] },
      { t: "dessiner et choisir des couleurs", r: ["design"] },
      { t: "mesurer, découper, assembler", r: ["cao"] },
      { t: "garder ton calme quand ça stresse", r: ["pilote", "chef"] } ] },
    { q: "Le jeu qui te ressemble le plus…", rep: [
      { t: "un casse-tête ou un jeu d'énigmes", r: ["defis"] },
      { t: "un jeu de construction", r: ["cao"] },
      { t: "un jeu de course ou de combat", r: ["pilote", "vitesse"] },
      { t: "un jeu de stratégie ou de gestion", r: ["chef"] } ] },
    { q: "Ton point fort dans une équipe…", rep: [
      { t: "je motive les autres", r: ["chef"] },
      { t: "je suis précis·e et patient·e", r: ["vitesse", "cao"] },
      { t: "je suis créatif·ve", r: ["design"] },
      { t: "je suis organisé·e et je n'oublie rien", r: ["redac"] } ] },
    { q: "Pour toi, un travail réussi, c'est…", rep: [
      { t: "un programme rapide et optimisé", r: ["vitesse"] },
      { t: "un document complet et bien rangé", r: ["redac"] },
      { t: "un objet solide qui fonctionne", r: ["cao"] },
      { t: "un résultat beau et original", r: ["design"] } ] }
  ],

  /* Atelier « Trouver un nom » : banque de mots par thème */
  mots: {
    "Robotique":   ["Robot", "Bot", "Circuit", "Puce", "Capteur", "Code", "Pixel", "Volt", "Électron", "Cyber", "Laser", "Mécha", "Binaire", "Algo"],
    "Vitesse":     ["Flash", "Éclair", "Fusée", "Turbo", "Sprint", "Comète", "Bolide", "Express", "Nitro", "Rafale"],
    "Combat SUMO": ["Titan", "Bulldozer", "Rhino", "Colosse", "Bouclier", "Bélier", "Samouraï", "Ninja", "Gladiateur", "Choc"],
    "Animaux":     ["Lynx", "Faucon", "Guépard", "Loup", "Panthère", "Requin", "Phénix", "Dragon", "Scarabée", "Fourmi"],
    "Valeurs":     ["Équipe", "Union", "Défi", "Énergie", "Génie", "Audace", "Victoire", "Esprit", "Force", "Malin"],
    "Chez nous":   ["Marais", "Opale", "Pascal", "Pascaline", "Audomarois", "Nord", "Côte", "Phare"]
  },
  prefixes: ["Robo", "Cyber", "Méga", "Turbo", "Techno", "Nano", "Giga", "Ultra", "Hyper", "Électro"],
  suffixes: ["bot", "tron", "ix", "tech", "matic", "zilla", "ium", "X", " 3000", "volt"],
  /* Modèles de noms : {A} et {B} = deux mots choisis, {a} = mot en minuscules,
     {P} = préfixe, {S} = suffixe, {MV} = mot-valise (Turbo + Lynx = Turbolynx) */
  modeles: ["Les {A}", "{P}{a}", "{A}{S}", "Team {A}", "{A} {B}", "{A}-{B}", "{MV}", "Les {A} {B}", "{A} Racing", "{P}-{A}"],

  devises: [
    "Plus vite, plus fort, ensemble !",
    "Un code, une équipe, une victoire.",
    "Rien ne nous arrête… sauf la ligne d'arrivée !",
    "Programmés pour gagner.",
    "Petits robots, grandes idées.",
    "L'union fait la force… et la vitesse !",
    "Zéro bug, 100 % équipe.",
    "On pousse, on code, on gagne !"
  ]
};
