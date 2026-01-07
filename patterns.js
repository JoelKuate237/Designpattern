const patterns = [
    // --- CRÉATION (Comment on crée des objets) ---
    {
        id: "singleton",
        name: "Singleton (Le Chef Unique)",
        category: "Création",
        description: "C'est une règle qui dit qu'il ne peut y avoir qu'un seul objet de ce type, pas deux !",
        analogy: "C'est comme la maîtresse dans ta classe. Il n'y en a qu'une seule. Si Léo lève la main, il parle à la maîtresse. Si Sarah lève la main, elle parle à la MÊME maîtresse.",
        code: `class Maitresse {
    constructor() {
        // Est-ce qu'il y a déjà une maîtresse ?
        if (Maitresse.instance) {
            // Oui ! Alors on retourne celle qui existe déjà
            return Maitresse.instance;
        }
        // Non, c'est la première fois. Bonjour maîtresse !
        this.humeur = "Gentille";
        Maitresse.instance = this;
    }

    direBonjour() {
        console.log("Bonjour les enfants !");
    }
}`,
        usage: `// Le premier jour d'école
const maitresseDuMatin = new Maitresse();

// L'après-midi, est-ce une nouvelle dame ?
const maitresseApresMidi = new Maitresse();

// On vérifie : est-ce que c'est la même personne ?
console.log(maitresseDuMatin === maitresseApresMidi); // VRAI ! C'est la même.`
    },
    {
        id: "factory",
        name: "Factory (L'Usine à Jouets)",
        category: "Création",
        description: "C'est une machine qui fabrique des objets pour toi, pour que tu n'aies pas à les construire toi-même.",
        analogy: "Imagine une machine magique 🎁. Tu appuies sur le bouton 'Voiture', elle te donne une voiture. Tu appuies sur 'Poupée', elle te donne une poupée. Tu ne sais pas comment la machine fonctionne à l'intérieur, tu récupères juste ton jouet.",
        code: `class Voiture {
    jouer() { console.log("Vroum vroum ! La voiture roule."); }
}

class Poupee {
    jouer() { console.log("La poupée dit : Je t'aime !"); }
}

class MachineAJouets {
    fabriquer(type) {
        // La machine décide quoi fabriquer
        if (type === 'voiture') {
            return new Voiture(); // Tiens, une voiture !
        } else if (type === 'poupee') {
            return new Poupee(); // Tiens, une poupée !
        }
    }
}`,
        usage: `const machine = new MachineAJouets();

// Je veux une voiture !
const monCadeau = machine.fabriquer('voiture');
monCadeau.jouer(); // Vroum vroum !`
    },
    {
        id: "builder",
        name: "Builder (Le Jeu de Construction)",
        category: "Création",
        description: "C'est une façon de construire un objet compliqué étape par étape, comme avec des briques LEGO.",
        analogy: "Comme quand tu commandes un hamburger 🍔. D'abord le pain, ensuite la viande, puis le fromage, et enfin la sauce. Tu construis ton propre burger unique !",
        code: `class Burger {
    constructor() {
        // Au début, le burger est vide
        this.pain = "Normal";
        this.viande = "";
        this.fromage = false;
    }
}

class Cuisinier {
    constructor() { this.burger = new Burger(); }

    // Étape 1 : Mettre la viande
    ajouterViande() { 
        this.burger.viande = "Boeuf"; 
        return this; // Je suis prêt pour la suite
    }

    // Étape 2 : Mettre le fromage
    ajouterFromage() { 
        this.burger.fromage = true; 
        return this; 
    }

    // Étape 3 : Servir le plateau
    servir() { return this.burger; }
}`,
        usage: `// On demande au cuisinier de préparer NOTRE burger
const monRepas = new Cuisinier()
    .ajouterViande()   // Avec de la viande...
    .ajouterFromage()  // ...et du fromage !
    .servir();         // C'est prêt !

console.log(monRepas);`
    },
    {
        id: "abstract_factory",
        name: "Abstract Factory (Le Kit Complet)",
        category: "Création",
        description: "C'est comme acheter une panoplie complète qui va ensemble.",
        analogy: "Si tu achètes le déguisement 'Chevalier', tu as l'épée DE chevalier ET le bouclier DE chevalier. Tu ne peux pas avoir un pistolet laser avec ton armure de chevalier, ça ne va pas ensemble !",
        code: `// --- Kit Chevalier ---
class EpeeChevalier { frapper() { console.log("Coup d'épée !"); } }
class BouclierChevalier { proteger() { console.log("Le bois bloque le coup !"); } }

// --- Kit Spatial ---
class SabreLaser { frapper() { console.log("Zzzzz... Woush !"); } }
class BouclierLaser { proteger() { console.log("Champ de force activé !"); } }

class MagasinDeJouets {
    static donnerPanoplie(theme) {
        if (theme === 'moyen-age') {
            // On donne tout le kit du chevalier
            return { arme: new EpeeChevalier(), defense: new BouclierChevalier() };
        } else {
            // On donne tout le kit du futur
            return { arme: new SabreLaser(), defense: new BouclierLaser() };
        }
    }
}`,
        usage: `// Je veux jouer au chevalier !
const monCostume = MagasinDeJouets.donnerPanoplie('moyen-age');

monCostume.arme.frapper();   // Coup d'épée !
monCostume.defense.proteger(); // Le bois bloque !`
    },
    {
        id: "prototype",
        name: "Prototype (La Photocopieuse)",
        category: "Création",
        description: "Au lieu de tout refaire depuis le début, on prend un objet qui existe déjà et on le copie.",
        analogy: "Tu as fait un super dessin 🎨. Ton copain veut le même. Au lieu de tout redessiner pendant 1 heure, tu le passes à la photocopieuse ! Hop, tu as le même dessin en 1 seconde.",
        code: `const moutonOriginal = {
    nom: "Dolly",
    manger: function() { console.log("Miam de l'herbe..."); }
};

// On clone le mouton !
const moutonClone = Object.create(moutonOriginal);
moutonClone.nom = "Dolly Junior"; // On change juste son nom`,
        usage: `console.log("Original : " + moutonOriginal.nom);
console.log("Clone : " + moutonClone.nom);

// Le clone sait manger comme sa maman
moutonClone.manger();`
    },

    // --- STRUCTURE (Comment on range les objets) ---
    {
        id: "adapter",
        name: "Adapter (L'Adaptateur)",
        category: "Structure",
        description: "Permet de connecter deux objets qui ne parlent pas la même langue ou n'ont pas la même forme.",
        analogy: "C'est comme quand tu veux brancher ta console de jeux vidéo 🎮. La prise est ronde, mais le trou au mur est carré. Il te faut un petit bout de plastique (l'adaptateur) pour que ça rentre !",
        code: `class RobotParlantAnglais {
    sayHello() { return "Hello my friend!"; }
}

class RobotParlantFrancais {
    direBonjour() { return "Bonjour mon ami !"; }
}

class Traducteur {
    constructor(robotAnglais) {
        this.robot = robotAnglais;
    }

    // On transforme 'sayHello' en 'direBonjour'
    direBonjour() {
        const messageAnglais = this.robot.sayHello();
        return "Traduction : " + messageAnglais;
    }
}`,
        usage: `const robotUS = new RobotParlantAnglais();
const adaptateur = new Traducteur(robotUS);

// Maintenant le robot anglais semble parler français !
console.log(adaptateur.direBonjour());`
    },
    {
        id: "decorator",
        name: "Decorator (La Décoration)",
        category: "Structure",
        description: "Ajouter des trucs cool sur un objet sans le casser.",
        analogy: "C'est comme toi en hiver ❄️. Tu mets un pull. Puis tu mets un manteau par-dessus. Puis une écharpe. Tu es toujours toi, mais tu as des nouvelles fonctionnalités (tu as chaud !).",
        code: `class GlaceSimple {
    prix() { return 2; } // 2 euros
    parfum() { return "Vanille"; }
}

// Une fonction qui rajoute du chocolat
function avecChocolat(glace) {
    const ancienPrix = glace.prix();
    // Le nouveau prix est l'ancien + 1 euro
    glace.prix = () => ancienPrix + 1;
    
    const ancienParfum = glace.parfum();
    // On change le nom
    glace.parfum = () => ancienParfum + " + Coulis Chocolat";
    
    return glace;
}`,
        usage: `let maGlace = new GlaceSimple();
console.log(maGlace.parfum() + " = " + maGlace.prix() + "€");

// On ajoute l'option chocolat !
maGlace = avecChocolat(maGlace);
console.log(maGlace.parfum() + " = " + maGlace.prix() + "€");`
    },
    {
        id: "facade",
        name: "Facade (La Télécommande)",
        category: "Structure",
        description: "Cacher les trucs compliqués derrière un seul bouton simple.",
        analogy: "Quand tu allumes la télé 📺. Tu appuies juste sur le bouton rouge. Mais dedans, il y a des milliers de fils électriques qui s'activent ! Heureusement, tu n'as pas besoin de toucher aux fils, juste au bouton.",
        code: `class Ordinateur {
    allumerProcesseur() { console.log("Le cerveau se réveille..."); }
    allumerEcran() { console.log("Lumière écran : ON"); }
    verifierInternet() { console.log("Wifi : Connecté"); }
}

class BoutonMarche {
    constructor(ordi) { this.ordi = ordi; }
    
    // Un seul bouton fait tout le travail !
    appuyer() {
        console.log("--- Démarrage ---");
        this.ordi.allumerProcesseur();
        this.ordi.allumerEcran();
        this.ordi.verifierInternet();
    }
}`,
        usage: `const monPC = new Ordinateur();
const bouton = new BoutonMarche(monPC);

// Clic ! Tout s'allume tout seul.
bouton.appuyer();`
    },
    {
        id: "composite",
        name: "Composite (La Boîte dans la Boîte)",
        category: "Structure",
        description: "Traiter un groupe d'objets comme si c'était un seul objet.",
        analogy: "C'est comme un carton de déménagement 📦. Dans le carton, il y a des livres, mais il y a aussi une petite boîte avec des stylos. Pour le déménageur, peu importe : il prend le 'Grand Carton', ça contient tout le reste.",
        code: `class Jouet {
    constructor(nom) { this.nom = nom; }
    ranger() { console.log("Je range : " + this.nom); }
}

class BoiteDeJouets {
    constructor() { this.contenu = []; }
    
    ajouter(truc) { this.contenu.push(truc); }
    
    // Quand on range la boîte, on range TOUT ce qu'il y a dedans
    ranger() {
        console.log("-- Rangement de la grosse boîte --");
        this.contenu.forEach(jouet => jouet.ranger());
    }
}`,
        usage: `const ballon = new Jouet("Ballon");
const nounours = new Jouet("Nounours");
const coffre = new BoiteDeJouets();

coffre.ajouter(ballon);
coffre.ajouter(nounours);

// On range tout d'un coup !
coffre.ranger();`
    },
    {
        id: "proxy",
        name: "Proxy (Le Garde du Corps)",
        category: "Structure",
        description: "Quelqu'un qui vérifie si tu as le droit de passer avant de te laisser voir le Roi.",
        analogy: "C'est comme tes parents quand quelqu'un frappe à la porte 🚪. Ils regardent par le judas. Si c'est un ami, ils ouvrent. Si c'est un inconnu méchant, ils n'ouvrent pas. Ils protègent la maison.",
        code: `const LeVraiCoffreFort = {
    ouvrir: () => console.log("Cric... Crac... Le coffre est ouvert ! 💰")
};

const Gardien = {
    ouvrir: (motDePasse) => {
        if (motDePasse === "1234") {
            // Le mot de passe est bon, on laisse passer
            LeVraiCoffreFort.ouvrir();
        } else {
            console.log("STOP ! Mauvais mot de passe ! ⛔");
        }
    }
};`,
        usage: `// On essaie d'ouvrir avec le mauvais code
Gardien.ouvrir("0000");

// On essaie avec le bon code
Gardien.ouvrir("1234");`
    },
    {
        id: "bridge",
        name: "Bridge (La Manette Universelle)",
        category: "Structure",
        description: "Séparer l'objet de ce qu'il fait, pour pouvoir les mélanger.",
        analogy: "Imagine que tu as des formes (Rond, Carré) et des couleurs (Rouge, Bleu). Au lieu de fabriquer 'RondRouge', 'RondBleu', 'CarréRouge'... tu fabriques juste les formes et tu leur donnes un pot de peinture. La forme et la couleur sont séparées.",
        code: `class PeintureRouge {
    getCouleur() { return "Rouge"; }
}

class PeintureBleue {
    getCouleur() { return "Bleu"; }
}

class Forme {
    constructor(peinture) { this.peinture = peinture; }
}

class Rond extends Forme {
    dessiner() { 
        console.log("Je suis un Rond " + this.peinture.getCouleur()); 
    }
}`,
        usage: `const potRouge = new PeintureRouge();
const monRond = new Rond(potRouge);

monRond.dessiner(); // Je suis un Rond Rouge`
    },
    {
        id: "flyweight",
        name: "Flyweight (Le Partage)",
        category: "Structure",
        description: "Partager les choses communes pour ne pas prendre trop de place.",
        analogy: "À la bibliothèque 📚, il n'y a pas un livre pour chaque enfant. Il y a UN exemplaire de Harry Potter, et les enfants se le prêtent. On économise de la place sur les étagères !",
        code: `// Le livre unique
class Livre {
    constructor(titre) { this.titre = titre; }
}

// La bibliothèque
class Biblio {
    constructor() { this.livres = {}; }
    
    getLivre(titre) {
        if (!this.livres[titre]) {
            console.log("Achat du livre : " + titre);
            this.livres[titre] = new Livre(titre);
        }
        return this.livres[titre];
    }
}`,
        usage: `const biblio = new Biblio();

// Lundi, Tom emprunte Harry Potter
const livre1 = biblio.getLivre("Harry Potter");

// Mardi, Sarah emprunte Harry Potter
const livre2 = biblio.getLivre("Harry Potter");

// C'est exactement le même livre physique !
console.log(livre1 === livre2); // VRAI`
    },

    // --- COMPORTEMENT (Comment les objets discutent) ---
    {
        id: "observer",
        name: "Observer (L'Alerte)",
        category: "Comportement",
        description: "Prévenir tout le monde quand quelque chose change.",
        analogy: "À l'école, quand la cloche sonne 🔔, tous les élèves savent que c'est l'heure de la récré. La cloche n'a pas besoin d'aller voir chaque élève un par un. Elle sonne une fois, et tout le monde réagit !",
        code: `class ClocheEcole {
    constructor() { this.eleves = []; }
    
    // Un élève s'inscrit pour écouter la cloche
    ajouterEleve(nom) { this.eleves.push(nom); }
    
    sonner() {
        console.log("DRIIIIING ! 🔔");
        // On prévient tout le monde
        this.eleves.forEach(nom => {
            console.log(nom + " sort en récréation !");
        });
    }
}`,
        usage: `const ecole = new ClocheEcole();

ecole.ajouterEleve("Lucas");
ecole.ajouterEleve("Emma");

// La cloche sonne une seule fois
ecole.sonner();`
    },
    {
        id: "strategy",
        name: "Strategy (Le Choix du Chemin)",
        category: "Comportement",
        description: "Choisir une façon de faire différente selon la situation.",
        analogy: "Pour aller à l'école 🏫 : s'il fait beau, tu y vas à **vélo**. S'il pleut, tu y vas en **voiture**. Le but est le même (aller à l'école), mais la stratégie change selon la météo.",
        code: `class Enfant {
    setMoyenTransport(transport) {
        this.transport = transport;
    }
    
    allerAEcole() {
        return this.transport();
    }
}

const velo = () => "Je pédale, il fait beau ! 🚲";
const voiture = () => "Je monte en voiture, il pleut... 🚗";`,
        usage: `const theo = new Enfant();

// Il fait beau aujourd'hui
theo.setMoyenTransport(velo);
console.log(theo.allerAEcole());

// Le lendemain, il pleut
theo.setMoyenTransport(voiture);
console.log(theo.allerAEcole());`
    },
    {
        id: "state",
        name: "State (L'Humeur)",
        category: "Comportement",
        description: "Un objet change de comportement quand son état change.",
        analogy: "Comme Hulk 🦸‍♂️. Quand il est calme (État 'Bruce Banner'), il est gentil et intelligent. Quand il est énervé (État 'Hulk'), il casse tout ! C'est la même personne, mais il agit différemment selon son état.",
        code: `class SuperHeros {
    constructor() { this.etat = "calme"; }
    
    seFacher() { this.etat = "enervé"; }
    seCalmer() { this.etat = "calme"; }
    
    parler() {
        if (this.etat === "calme") {
            console.log("Bonjour, je suis Bruce. 🤓");
        } else {
            console.log("HULK ÉCRASE TOUT !!! 😡");
        }
    }
}`,
        usage: `const heros = new SuperHeros();
heros.parler(); // Bruce

heros.seFacher(); // Attention...
heros.parler(); // HULK !`
    },
    {
        id: "command",
        name: "Command (Le Serveur)",
        category: "Comportement",
        description: "Transformer une action en un objet pour pouvoir la stocker ou l'annuler.",
        analogy: "Au restaurant 🍽️. Tu ne parles pas au cuisinier. Tu parles au serveur. Il écrit ta commande sur un papier. Il peut donner ce papier au cuisinier maintenant, ou dans 10 minutes. Le papier c'est la 'Commande'.",
        code: `class Lumiere {
    allumer() { console.log("Clic ! Lumière allumée 💡"); }
}

// Le petit papier de commande
class OrdreAllumer {
    constructor(lumiere) { this.lumiere = lumiere; }
    executer() { this.lumiere.allumer(); }
}

class Telecommande {
    presseBouton(commande) {
        console.log("J'envoie l'ordre...");
        commande.executer();
    }
}`,
        usage: `const lampeSalon = new Lumiere();
const ordre = new OrdreAllumer(lampeSalon);
const telecommande = new Telecommande();

telecommande.presseBouton(ordre);`
    },
    {
        id: "iterator",
        name: "Iterator (Le Lecteur MP3)",
        category: "Comportement",
        description: "Parcourir une liste d'objets un par un sans savoir comment ils sont rangés.",
        analogy: "Sur ton lecteur de musique 🎵, tu appuies sur 'Suivant'. Tu t'en fiches de savoir où est stockée la chanson dans la mémoire. Tu veux juste la chanson suivante, puis la suivante, jusqu'à la fin.",
        code: `const maPlaylist = ["Chanson 1", "Chanson 2", "Chanson 3"];

// L'itérateur sait comment lire la liste
const lecteurMusique = maPlaylist[Symbol.iterator]();

console.log(lecteurMusique.next().value); // Joue la 1
console.log(lecteurMusique.next().value); // Joue la 2
console.log(lecteurMusique.next().value); // Joue la 3`,
        usage: `// Tu peux aussi faire une boucle automatique
for (let chanson of maPlaylist) {
    console.log("En lecture : " + chanson);
}`
    },
    {
        id: "chain",
        name: "Chain of Responsibility (La Chaîne)",
        category: "Comportement",
        description: "Passer une demande à une chaîne de personnes. Si la première ne peut pas aider, elle passe à la suivante.",
        analogy: "Tu demandes de l'argent de poche 💶. 1. Tu demandes à Maman. Si elle dit oui, super. Si elle dit non... 2. Tu demandes à Papa. S'il dit non... 3. Tu demandes à Grand-Mère (elle dit toujours oui !).",
        code: `class Papa {
    setSuivant(suivant) { this.suivant = suivant; }
    
    demander(montant) {
        if (montant < 5) {
            console.log("Papa : Ok, tiens 5 euros.");
        } else if (this.suivant) {
            console.log("Papa : C'est trop cher, demande à Papi...");
            this.suivant.demander(montant);
        }
    }
}

class Papi {
    demander(montant) { console.log("Papi : Bien sûr mon petit !"); }
}`,
        usage: `const papa = new Papa();
const papi = new Papi();
papa.setSuivant(papi);

console.log("-- Demande pour un bonbon (2€) --");
papa.demander(2);

console.log("-- Demande pour un jeu vidéo (50€) --");
papa.demander(50);`
    },
    {
        id: "mediator",
        name: "Mediator (La Tour de Contrôle)",
        category: "Comportement",
        description: "Un chef qui organise les discussions pour que tout le monde ne parle pas en même temps.",
        analogy: "Dans le ciel, les avions ✈️ ne se parlent pas entre eux ('Eh toi, décale-toi !'). Ils parlent tous à la Tour de Contrôle. La tour dit à l'avion A d'atterrir et à l'avion B d'attendre.",
        code: `class TourDeControle {
    recevoirMessage(message, avion) {
        console.log("La Tour dit : J'ai reçu le message de " + avion.nom);
        console.log("Message : " + message);
    }
}

class Avion {
    constructor(nom, tour) { 
        this.nom = nom; 
        this.tour = tour; 
    }
    parler(message) {
        // L'avion ne parle qu'à la tour
        this.tour.recevoirMessage(message, this);
    }
}`,
        usage: `const tour = new TourDeControle();
const avion1 = new Avion("Airbus 123", tour);

avion1.parler("Je veux atterrir !");`
    },
    {
        id: "memento",
        name: "Memento (Le Point de Sauvegarde)",
        category: "Comportement",
        description: "Sauvegarder l'état d'un objet pour pouvoir revenir en arrière plus tard.",
        analogy: "Comme dans un jeu vidéo 🎮. Avant de combattre le Boss, tu fais 'Sauvegarder'. Si tu perds, tu peux recharger la partie et revenir exactement là où tu étais avant le combat.",
        code: `class JeuVideo {
    constructor() { this.niveau = 1; this.vies = 3; }
    
    sauvegarder() {
        // On crée une photo de l'état actuel
        return { niveau: this.niveau, vies: this.vies };
    }
    
    charger(sauvegarde) {
        this.niveau = sauvegarde.niveau;
        this.vies = sauvegarde.vies;
    }
}`,
        usage: `const monJeu = new JeuVideo();
monJeu.niveau = 5;
console.log("Niveau actuel : " + monJeu.niveau);

// Vite, une sauvegarde !
const maSauvegarde = monJeu.sauvegarder();

monJeu.niveau = 99; // Oh non, j'ai fait une bêtise...
console.log("Niveau buggé : " + monJeu.niveau);

// Ouf, je recharge
monJeu.charger(maSauvegarde);
console.log("Retour au niveau : " + monJeu.niveau);`
    },
    {
        id: "template",
        name: "Template Method (La Recette de Cuisine)",
        category: "Comportement",
        description: "Définir les étapes principales d'une recette, mais laisser les détails changer un peu.",
        analogy: "La recette des pâtes 🍝 : 1. Faire bouillir l'eau. 2. Mettre les pâtes. 3. Mettre la sauce. Tout le monde fait 1 et 2 pareil. Mais pour la 3, tu peux mettre de la sauce tomate ou de la crème. La base est la même, la fin change.",
        code: `class RecettePates {
    preparer() {
        this.bouillirEau();
        this.ajouterSauce(); // Ça, ça dépend du chef !
    }
    bouillirEau() { console.log("L'eau bout ! Glouglou."); }
    ajouterSauce() {} // Vide pour l'instant
}

class PatesCarbo extends RecettePates {
    ajouterSauce() { console.log("Je mets de la crème et des lardons !"); }
}

class PatesBolo extends RecettePates {
    ajouterSauce() { console.log("Je mets de la sauce tomate !"); }
}`,
        usage: `console.log("-- Menu 1 --");
new PatesCarbo().preparer();

console.log("-- Menu 2 --");
new PatesBolo().preparer();`
    },
    {
        id: "visitor",
        name: "Visitor (Le Guide Touristique)",
        category: "Comportement",
        description: "Ajouter une nouvelle action à des objets sans les modifier.",
        analogy: "Un touriste visite Paris 📸. Il visite la Tour Eiffel, puis le Musée. La Tour Eiffel ne change pas, elle reste une tour. Mais le touriste fait une action différente devant (il prend une photo). Le 'Visiteur' (touriste) fait l'action.",
        code: `class Zoo {
    // Le zoo accepte les visiteurs
    accept(visiteur) { visiteur.visiterZoo(this); }
}

class Cinema {
    accept(visiteur) { visiteur.visiterCinema(this); }
}

class EnfantVisiteur {
    visiterZoo(zoo) { console.log("Je regarde les lions ! 🦁"); }
    visiterCinema(cine) { console.log("Je mange du popcorn ! 🍿"); }
}`,
        usage: `const monZoo = new Zoo();
const monCine = new Cinema();
const petitTim = new EnfantVisiteur();

// Tim va au zoo
monZoo.accept(petitTim);

// Tim va au ciné
monCine.accept(petitTim);`
    },
    {
        id: "interpreter",
        name: "Interpreter (Le Traducteur)",
        category: "Comportement",
        description: "Comprendre et exécuter un langage.",
        analogy: "Comme lire une partition de musique 🎼. Les ronds noirs sur le papier sont un langage. Le musicien 'interprète' les ronds noirs pour faire de la musique avec son piano.",
        code: `// Un mini langage : "1 plus 1"
class TraducteurMaths {
    calculer(phrase) {
        if (phrase.includes("plus")) {
            const morceaux = phrase.split(" plus ");
            // On transforme "1" (texte) en 1 (nombre)
            return parseInt(morceaux[0]) + parseInt(morceaux[1]);
        }
    }
}`,
        usage: `const interprete = new TraducteurMaths();
const resultat = interprete.calculer("5 plus 3");

console.log("5 plus 3, ça fait : " + resultat);`
    },

    // --- AUTRES (Bonus) ---
    {
        id: "module",
        name: "Module (La Boîte Secrète)",
        category: "Autre",
        description: "Garder des secrets à l'intérieur et ne montrer que ce qui est nécessaire.",
        analogy: "Comme ton corps. Tu as un cœur et un estomac à l'intérieur (privé). Personne ne peut les toucher. Par contre, tu as une bouche pour parler (public). Tu caches l'intérieur, tu montres l'extérieur.",
        code: `const MonSecret = (function() {
    let argentCache = 1000; // Chut ! C'est secret 🤫

    return {
        // Ça, tout le monde peut le voir
        montrerArgent: function() {
            // Mais je ne montre pas tout... je mens un peu
            return "J'ai un peu d'argent...";
        },
        depenser: function(montant) {
            argentCache = argentCache - montant;
            console.log("J'ai dépensé " + montant + " euros.");
        }
    };
})();`,
        usage: `MonSecret.depenser(10);
// Impossible de voir 'argentCache' directement !
console.log(MonSecret.montrerArgent());`
    },
    {
        id: "null_object",
        name: "Null Object (L'Objet Fantôme)",
        category: "Autre",
        description: "Un objet vide qui ne fait rien, pour éviter les bugs quand quelque chose manque.",
        analogy: "Si tu perds ta chaussure 👟. Tu ne peux pas marcher pieds nus, ça fait mal. Alors tu mets une chaussure en carton. Elle n'est pas belle, elle ne sert à rien, mais elle te permet de continuer à marcher sans crier.",
        code: `class Chien {
    aboyer() { console.log("Wouaf !"); }
}

class ChienFantome {
    aboyer() { 
        // Je ne fais rien, silence complet...
        console.log("(Pas de chien.. silence)");
    }
}

function trouverChien(nom) {
    if (nom === "Rex") return new Chien();
    return new ChienFantome(); // Au lieu de renvoyer 'rien' (null)
}`,
        usage: `const monChien = trouverChien("Inconnu");

// Même si le chien n'existe pas, ça ne plante pas !
monChien.aboyer();`
    },
    {
        id: "middleware",
        name: "Middleware (La File d'Attente)",
        category: "Autre",
        description: "Des étapes qu'on traverse les unes après les autres.",
        analogy: "Comme à l'aéroport ✈️. Étape 1 : Enregistrer les bagages. Étape 2 : Contrôle de sécurité. Étape 3 : Monter dans l'avion. Tu es obligé de passer par la 1, puis la 2, pour arriver à la 3.",
        code: `class ChaineDeControle {
    constructor() { this.etapes = []; }
    
    ajouterEtape(fonction) { this.etapes.push(fonction); }
    
    lancer(voyageur) {
        // On fait passer le voyageur par toutes les étapes
        this.etapes.forEach(etape => etape(voyageur));
    }
}

const securite = (v) => console.log(v + " passe la sécurité 👮");
const embarquement = (v) => console.log(v + " monte dans l'avion 🛫");`,
        usage: `const aeroport = new ChaineDeControle();
aeroport.ajouterEtape(securite);
aeroport.ajouterEtape(embarquement);

aeroport.lancer("Léo");`
    },
    {
        id: "simple_factory",
        name: "Simple Factory (Le Distributeur)",
        category: "Autre",
        description: "Une façon simple de créer un objet.",
        analogy: "Le distributeur de bonbons 🍬. Tu mets une pièce, tu tournes la poignée, et le bonbon tombe. Tu ne sais pas comment il est arrivé là, tu sais juste qu'il est là.",
        code: `class FabriqueDeBonbons {
    static donnerBonbon(gout) {
        if (gout === "fraise") return "Bonbon Rose 🍓";
        if (gout === "citron") return "Bonbon Jaune 🍋";
    }
}`,
        usage: `const monGouter = FabriqueDeBonbons.donnerBonbon("fraise");
console.log("Miam : " + monGouter);`
    }
];
