# 🎧 VibeTune - Lecteur Musical Basé sur l'API Deezer

VibeTune est une application web simple et moderne permettant de rechercher des titres ou des artistes et d'écouter des extraits (previews) de 30 secondes, le tout alimenté par l'API publique de Deezer.

## ✨ Fonctionnalités

* **Recherche Intuitive :** Trouvez rapidement vos artistes et titres préférés.
* **Affichage par Cartes :** Résultats présentés dans une grille claire et esthétique.
* **Lecture d'Extraits :** Cliquez sur n'importe quel résultat pour lancer un extrait audio de 30 secondes fourni par Deezer.
* **Thème Sombre (Dark Theme) :** Interface moderne et reposante.
* **Barre de Lecture Fixe :** Affiche le titre en cours de lecture et permet de contrôler la lecture (pause/lecture).
* **Réactif (Responsive) :** Conçu pour fonctionner sur mobile, tablette et ordinateur de bureau.

## 🛠️ Technologies Utilisées

* **HTML5 :** Structure sémantique de l'application.
* **CSS3 :** Thème sombre, Flexbox et Grid pour la mise en page responsive.
* **JavaScript (ES6+) :** Logique de l'application, gestion des requêtes API et manipulation du DOM.
* **API Deezer :** Utilisée via la technique **JSONP** pour contourner les restrictions CORS du navigateur.

## 🚀 Comment Utiliser VibeTune

1.  **Cloner le dépôt** (si l'application est sur Git) ou télécharger les fichiers `index.html`, `styles.css` et `script.js`.
2.  **Ouvrir le fichier `index.html`** dans votre navigateur web.
3.  Dans la barre de recherche en haut, **entrez le nom d'un artiste ou d'un titre** (ex: "Daft Punk" ou "Bohemian Rhapsody").
4.  Cliquez sur le bouton **"Rechercher"** ou appuyez sur **Entrée**.
5.  Les résultats s'affichent sous forme de cartes.
6.  **Cliquez sur une carte** pour lancer la lecture de l'extrait dans la barre de lecteur en bas de l'écran.

## 🌐 Structure du Code

Le projet est organisé autour de trois fichiers principaux :

| Fichier | Rôle |
| :--- | :--- |
| `index.html` | Contient la structure (Header, Grille, Barre de Lecteur) et les identifiants uniques. |
| `styles.css` | Gère l'apparence, le thème sombre, la mise en page Grid, et la réactivité. |
| `script.js` | Gère l'interactivité, la connexion à l'API Deezer, l'affichage des résultats et le contrôle du lecteur `<audio>`. |

### 🔑 Note sur l'API Deezer (JSONP)

Le fichier `script.js` utilise la méthode **JSONP** (`output=jsonp`) pour la recherche. Cela permet de récupérer des données depuis un domaine différent sans rencontrer les problèmes de **Cross-Origin Resource Sharing (CORS)** qui sont fréquents lors des requêtes d'API directes effectuées depuis le navigateur.

---

## 🔧 Développement Local

Pour tester et développer l'application localement :

1.  Assurez-vous d'avoir les trois fichiers (`index.html`, `styles.css`, `script.js`) dans le même répertoire.
2.  Ouvrez `index.html` avec un navigateur moderne (Chrome, Firefox, Edge).
3.  Toutes les requêtes étant effectuées côté client via JSONP, aucun serveur de backend n'est requis.

## 📄 Licence

Ce projet est sous licence [Spécifiez la licence, par exemple : MIT].