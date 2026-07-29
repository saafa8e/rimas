// Serveur Node.js (Express) basique pour la connexion à la base de données MySQL "rimas"
// Pour l'utiliser: npm install express mysql2 cors dotenv
// Puis lancer: node server.js

const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Configuration de la Base de Données
const dbConfig = {
    host: 'localhost',
    user: 'root', // Modifiez si votre utilisateur MySQL est différent
    password: '', // Ajoutez votre mot de passe si vous en avez un
    database: 'rimas'
};

// Route pour tester la connexion et récupérer les produits
app.get('/api/products', async (req, res) => {
    try {
        const connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.execute('SELECT * FROM products');
        await connection.end();
        res.json(rows);
    } catch (error) {
        console.error("Erreur de connexion MySQL :", error);
        res.status(500).json({ error: "Impossible de se connecter à la base de données 'rimas'." });
    }
});

// Route pour récupérer les utilisateurs 
app.get('/api/users', async (req, res) => {
    try {
        const connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.execute('SELECT id, first_name, last_name, email, role FROM users');
        await connection.end();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Serveur API démarré sur http://localhost:${PORT}`);
    console.log(`Connecté à la base de données MySQL "rimas" (attente de requêtes)`);
});
