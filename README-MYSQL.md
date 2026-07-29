# Configuration de la Base de Données MySQL "rimas"

Pour finaliser la connexion de votre application à la base de données MySQL "rimas", suivez ces étapes :

## 1. Importer la Base de Données
Nous avons généré le fichier `rimas.sql` à la racine de votre projet.
Vous devez importer ce fichier dans votre serveur MySQL (comme XAMPP, WAMP, ou phpMyAdmin) :
1. Créez une base de données nommée **`rimas`**.
2. Importez le fichier `rimas.sql` dans cette base de données.

## 2. API Backend (Optionnel)
Actuellement, l'application fonctionne avec le `localStorage` pour persister les données sans nécessiter de serveur complexe.
Cependant, pour migrer vers la vraie base de données MySQL, vous aurez besoin de configurer le backend (ex: Laravel ou Express).

Nous avons créé un exemple de serveur Node.js / Express basique dans `server.js` pour vous montrer comment la connexion à MySQL est effectuée.

### Utilisation avec Node.js (Si vous ne voulez pas utiliser Laravel) :
```bash
npm install express mysql2 cors dotenv
node server.js
```
Cela démarrera un serveur sur le port 3001, connecté à votre base de données locale `rimas`, et capable de fournir l'API des produits.
