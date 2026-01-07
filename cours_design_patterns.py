# ==========================================
# APPRENDRE LES DESIGN PATTERNS EN PYTHON 🐍
# COMMENTAIRES "ZÉRO DÉBUTANT"
# ==========================================
# Ce fichier est fait pour être lu ligne par ligne.
# Chaque ligne de code est expliquée juste au-dessus.

# "import copy" permet d'utiliser une fonction spéciale de Python 
# pour copier des objets (comme une photocopieuse).
import copy

# On définit une "fonction" (une petite boîte à outils) pour afficher des jolis titres.
# "def" veut dire "définition".
def separateur(titre):
    # "print" sert à écrire du texte dans la console (l'écran noir).
    # "\n" veut dire "sauter une ligne".
    print("\n" + "="*50)
    # f"..." permet de mettre une variable (titre) directement dans le texte.
    # .upper() transforme le texte en MAJUSCULES.
    print(f" {titre.upper()}")
    print("="*50)

# ==========================================
# 1. CRÉATION (Comment on crée des objets)
# ==========================================

# ------------------------------------------
# SINGLETON (Le Chef Unique)
# ------------------------------------------

# On crée une "moule" (une classe) appelée Maitresse.
class Maitresse:
    # On crée une variable "_instance" pour se souvenir si la maîtresse existe déjà.
    # Au début, elle vaut "None" (rien du tout), car on n'a encore rien créé.
    _instance = None 

    # "__new__" est une fonction spéciale magique.
    # Elle se lance AVANT qu'on crée l'objet. C'est ici qu'on vérifie la règle d'unicité.
    def __new__(cls):
        # On regarde : est-ce que "_instance" est vide (None) ?
        if cls._instance is None:
            # Si oui, ça veut dire que c'est la toute première fois.
            print("Création de la maîtresse unique...")
            # On crée vraiment l'objet (la maîtresse) et on le stocke dans "_instance".
            # "super" appelle la méthode de base de Python pour créer un objet.
            cls._instance = super(Maitresse, cls).__new__(cls)
            # On lui donne une humeur.
            cls._instance.humeur = "Gentille"
        
        # Si "_instance" n'était pas vide (donc la maîtresse existait déjà),
        # on renvoie directement celle qui existe. On ne recrée rien !
        return cls._instance

    # Une fonction normale pour faire parler la maîtresse.
    # "self" représente l'objet lui-même (Moi, la maîtresse).
    def dire_bonjour(self):
        print("Bonjour les enfants !")

# On affiche le titre
separateur("Singleton")

# J'essaie de créer une première maîtresse.
maitresse1 = Maitresse()
# J'essaie d'en créer une deuxième.
maitresse2 = Maitresse()

# On vérifie : est-ce que maitresse1 est la même chose que maitresse2 ?
# "is" sert à comparer si ce sont les mêmes objets en mémoire.
print(f"Est-ce que c'est la même maîtresse ? {maitresse1 is maitresse2}") # Va afficher "True" (Vrai)


# ------------------------------------------
# FACTORY (L'Usine à Jouets)
# ------------------------------------------

# Deux classes simples (des moules) pour nos jouets.
class Voiture:
    def jouer(self):
        print("Vroum vroum ! La voiture roule.")

class Poupee:
    def jouer(self):
        print("La poupée dit : Je t'aime !")

# Voici l'usine. Elle sert à ne pas s'embêter à créer les objets soi-même avec "new".
class MachineAJouets:
    # La fonction "fabriquer" prend un mot (le nom du jouet) et nous donne l'objet.
    def fabriquer(self, type_jouet):
        # Si on demande une voiture...
        if type_jouet == 'voiture':
            # ... on crée et on renvoie une Voiture.
            return Voiture()
        # Si on demande une poupée...
        elif type_jouet == 'poupee':
            # ... on crée et on renvoie une Poupée.
            return Poupee()

separateur("Factory") # Juste pour l'affichage

# 1. On allume la machine (on crée l'objet usine).
machine = MachineAJouets()

# 2. On demande à la machine de fabriquer une voiture.
# On ne fait pas "Voiture()", on demande à la machine.
mon_cadeau = machine.fabriquer('voiture')

# 3. On utilise le cadeau.
mon_cadeau.jouer()


# ------------------------------------------
# BUILDER (Le Burger sur mesure)
# ------------------------------------------

# La classe Burger ne fait rien de spécial, elle stocke juste les ingrédients.
class Burger:
    # "__init__" est le constructeur. Il se lance quand on crée le Burger.
    def __init__(self):
        # Au début, le burger est basique.
        self.pain = "Normal"
        self.viande = ""
        self.fromage = False # False veut dire "Faux" (pas de fromage)
    
    # "__str__" est magique. Il permet de dire à Python comment afficher l'objet en texte.
    # Quand on fera "print(mon_burger)", c'est cette fonction qui répondra.
    def __str__(self):
        return f"Burger avec pain {self.pain}, viande {self.viande}, fromage={self.fromage}"

# Le Cuisinier aide à construire le burger étape par étape.
class Cuisinier:
    def __init__(self):
        # Dès qu'on crée le cuisinier, il commence un nouveau Burger vide.
        self.burger = Burger()

    # Une étape : ajouter de la viande.
    def ajouter_viande(self):
        self.burger.viande = "Boeuf"
        # IMPORTANT : On retourne "self" (le cuisinier lui-même).
        # Ça permet d’enchaîner les commandes comme : cuisinier.viande().fromage()
        return self 
    
    # Une autre étape : mettre du fromage.
    def ajouter_fromage(self):
        self.burger.fromage = True
        return self # On retourne le cuisinier pour la suite.
    
    # L'étape finale : donner le résultat.
    def servir(self):
        return self.burger

separateur("Builder")

# Regardez comme on enchaîne les points (.) :
# 1. On crée le Cuisinier -> Cuisinier()
# 2. On ajoute viande -> .ajouter_viande()
# 3. On ajoute fromage -> .ajouter_fromage()
# 4. On récupère le burger fini -> .servir()
mon_repas = Cuisinier().ajouter_viande().ajouter_fromage().servir()

print(mon_repas)


# ------------------------------------------
# PROTOTYPE (La Photocopieuse)
# ------------------------------------------

class Mouton:
    def __init__(self, nom):
        self.nom = nom
    
    def manger(self):
        print("Miam de l'herbe...")

    # C'est ici que la magie opère.
    def cloner(self):
        # "copy.deepcopy" est un outil puissant de Python qui crée une copie parfaite d'un objet.
        return copy.deepcopy(self)

separateur("Prototype")

# On crée un premier mouton à la main.
original = Mouton("Dolly")

# Pour le deuxième, on ne le crée pas à zéro, on copie le premier !
clone = original.cloner()
# On change juste son nom.
clone.nom = "Dolly Junior"

print(f"Original : {original.nom}")
print(f"Clone : {clone.nom}")


# ==========================================
# 2. STRUCTURE (Comment on range les objets)
# ==========================================

# ------------------------------------------
# ADAPTER (L'Adaptateur)
# ------------------------------------------

# Voici un Robot anglais. Il ne parle QUE anglais.
class RobotAnglais:
    def say_hello(self):
        return "Hello my friend!"

# Je veux un Robot qui parle français, mais je n'ai que le robot anglais.
# Je crée un Adaptateur.
class Adaptateur:
    # L'adaptateur prend le robot anglais et le garde avec lui.
    def __init__(self, robot_anglais):
        self.robot = robot_anglais
    
    # Voici la méthode que je VEUX utiliser.
    def dire_bonjour(self):
        # L'adaptateur demande au robot anglais de parler...
        texte_anglais = self.robot.say_hello()
        # ...et il traduit le résultat pour moi !
        return f"Traduction : {texte_anglais}"

separateur("Adapter")

# J'ai mon robot US.
robot_us = RobotAnglais()
# Je le branche dans l'adaptateur.
adaptateur = Adaptateur(robot_us)

# Maintenant j'utilise l'adaptateur comme si c'était un robot francophone.
print(adaptateur.dire_bonjour())


# ------------------------------------------
# DECORATOR (La Décoration)
# ------------------------------------------

# Une glace basique.
class GlaceSimple:
    def prix(self): 
        return 2 # Elle coûte 2 euros
    def parfum(self): 
        return "Vanille"

# Une "option" qu'on va mettre AUTOUR de la glace.
class OptionChocolat:
    # On lui donne la glace qu'on veut décorer.
    def __init__(self, glace):
        self.glace = glace
    
    # On modifie le prix.
    def prix(self):
        # On prend le prix de la glace originale et on ajoute 1.
        return self.glace.prix() + 1 
    
    # On modifie le nom du parfum.
    def parfum(self):
        # On prend le parfum original et on ajoute du texte.
        return self.glace.parfum() + " + Chocolat"

separateur("Decorator")

# 1. Je crée une glace simple.
ma_glace = GlaceSimple()
print(f"Simple : {ma_glace.parfum()} = {ma_glace.prix()}€")

# 2. Je "décore" ma glace avec l'option chocolat.
# "ma_glace_gourmande" contient maintenant la glace, emballée dans l'option chocolat.
ma_glace_gourmande = OptionChocolat(ma_glace)
print(f"Décorée : {ma_glace_gourmande.parfum()} = {ma_glace_gourmande.prix()}€")


# ------------------------------------------
# FACADE (Le Bouton Magique)
# ------------------------------------------

# Un système compliqué avec plein de sous-parties.
class Ordinateur:
    def cpu(self): print("Processeur OK")
    def ecran(self): print("Écran allumé")
    def wifi(self): print("Wifi connecté")

# La Façade : c'est une interface simple pour utiliser le truc compliqué.
class BoutonMarche:
    def __init__(self):
        # La Façade prépare tout le matériel compliqué en cachette.
        self.ordi = Ordinateur()
    
    # Une seule méthode simple pour l'utilisateur.
    def appuyer(self):
        print("--- Démarrage via Facade ---")
        # C'est la Façade qui sait dans quel ordre tout allumer.
        self.ordi.cpu()
        self.ordi.ecran()
        self.ordi.wifi()

separateur("Facade")
# L'utilisateur ne voit que le bouton simple.
bouton = BoutonMarche()
bouton.appuyer()


# ------------------------------------------
# PROXY (Le Garde du Corps)
# ------------------------------------------

class CoffreFort:
    def ouvrir(self): 
        print("Le coffre est ouvert ! 💰")

class Gardien:
    def __init__(self):
        # Le Gardien possède la clé du vrai coffre.
        self.vrai_coffre = CoffreFort()

    # Le gardien intercepte la demande d'ouverture.
    def ouvrir(self, code):
        # Il vérifie le mot de passe AVANT d'agir.
        if code == "1234":
            # Si c'est bon, il laisse passer vers le vrai coffre.
            self.vrai_coffre.ouvrir()
        else:
            # Sinon, il bloque.
            print("STOP ! Mauvais code ! ⛔")

separateur("Proxy")
garde = Gardien()

print("Tentative avec 0000 :")
garde.ouvrir("0000") # Le gardien dit non.

print("Tentative avec 1234 :")
garde.ouvrir("1234") # Le gardien dit oui.


# ==========================================
# 3. COMPORTEMENT (Les discussions entre objets)
# ==========================================

# ------------------------------------------
# OBSERVER (L'Alerte / Newsletter)
# ------------------------------------------

class ClocheEcole:
    def __init__(self):
        # Une liste vide pour noter les noms des gens à prévenir.
        self.abonnes = []

    # Quelqu'un s'abonne pour être prévenu.
    def ajouter_abonne(self, nom):
        self.abonnes.append(nom) # "append" ajoute à la fin de la liste.

    # Quand l'événement arrive (la cloche sonne).
    def sonner(self):
        print("DRIIIIING ! 🔔")
        # On parcourt toute la liste des abonnés pour les prévenir un par un.
        for personne in self.abonnes:
            print(f"{personne} sort en récréation !")

separateur("Observer")
ecole = ClocheEcole()

# Deux élèves s'inscrivent.
ecole.ajouter_abonne("Lucas")
ecole.ajouter_abonne("Emma")

# La cloche sonne UNE fois, mais TOUT LE MONDE est prévenu.
ecole.sonner()


# ------------------------------------------
# STRATEGY (Le Choix de la méthode)
# ------------------------------------------

class Enfant:
    def __init__(self):
        self.moyen_de_transport = None # Pas de transport défini au début

    # On peut changer la stratégie (le moyen de transport) quand on veut.
    def choisir_transport(self, fonction_transport):
        self.moyen_de_transport = fonction_transport

    # L'action principale. Elle utilise la stratégie actuelle.
    def aller_ecole(self):
        # On exécute la fonction qui a été choisie.
        self.moyen_de_transport()

# Deux stratégies différentes (deux fonctions).
def velo(): 
    print("Je pédale 🚲 (Stratégie Vélo)")

def voiture(): 
    print("Je vais en voiture 🚗 (Stratégie Voiture)")

separateur("Strategy")
theo = Enfant()

# Cas 1 : Il fait beau. On donne la stratégie "velo" à Théo.
theo.choisir_transport(velo)
theo.aller_ecole()

# Cas 2 : Il pleut. On change la stratégie pour "voiture".
theo.choisir_transport(voiture)
theo.aller_ecole()


# ------------------------------------------
# STATE (L'Humeur changeante)
# ------------------------------------------

class SuperHeros:
    def __init__(self):
        # L'état initial.
        self.etat = "calme"
    
    # La façon de parler change selon l'état actuel de l'objet.
    def parler(self):
        if self.etat == "calme":
            print("Bonjour, je suis Bruce. (État Calme)")
        else:
            print("HULK ÉCRASE TOUT !!! (État Énervé)")
            
separateur("State")
hulk = SuperHeros()

# Au début il est calme.
hulk.parler()

# On change son état interne.
hulk.etat = "enervé"
# On appelle la MÊME méthode, mais le résultat est DIFFERENT.
hulk.parler()


# ------------------------------------------
# ITERATOR (Le Lecteur pas à pas)
# ------------------------------------------

# Une liste simple.
ma_playlist = ["Chanson 1", "Chanson 2", "Chanson 3"]

separateur("Iterator")

# "iter()" crée un petit robot (un itérateur) capable de lire la liste élément par élément.
mon_iterateur = iter(ma_playlist)

# "next()" demande au robot : "Donne-moi le suivant !"
print(next(mon_iterateur)) # Affiche Chanson 1
print(next(mon_iterateur)) # Affiche Chanson 2
print(next(mon_iterateur)) # Affiche Chanson 3

# Si on rappelait next() une 4ème fois, ça planterait car il n'y a plus rien !


# ------------------------------------------
# TEMPLATE METHOD (La Recette à trous)
# ------------------------------------------

class RecettePates:
    # C'est la méthode principale qui définit l'ordre des étapes.
    def cuisiner(self):
        self.bouillir_eau()   # Étape 1 : toujours pareille
        self.ajouter_sauce()  # Étape 2 : change selon le chef !
    
    def bouillir_eau(self):
        print("L'eau bout ! Glouglou.")
    
    # Une méthode vide que les enfants DEVRONT remplir.
    def ajouter_sauce(self):
        pass # "pass" veut dire "ne rien faire pour l'instant".

# Une variante de la recette.
class PatesCarbo(RecettePates):
    # On remplit le trou de la méthode manquante.
    def ajouter_sauce(self):
        print("Je mets de la crème et des lardons.")

# Une autre variante.
class PatesBolo(RecettePates):
    def ajouter_sauce(self):
        print("Je mets de la sauce tomate.")

separateur("Template Method")

print("- Recette 1 -")
# On crée l'objet et on lance la méthode principale "cuisiner".
plat1 = PatesCarbo()
plat1.cuisiner()

print("\n- Recette 2 -")
plat2 = PatesBolo()
plat2.cuisiner()

# ==========================================
# FIN DU COURS
# N'hésite pas à modifier les "print" pour voir ce qui se passe !
# ==========================================
