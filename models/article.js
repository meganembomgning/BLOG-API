const db = require('../config/bd');

const Article = {
    // Récupérer tous les articles
    getAll: (filters) => {
        let query = 'SELECT * FROM articles WHERE 1=1';
        const params = [];
        if (filters.categorie) {
            query += ' AND categorie = ?'; 
            params.push(filters.categorie);
        }
        if (filters.auteur) {
            query += ' AND auteur = ?'; 
            params.push(filters.auteur);
        }
        if (filters.date) {
            query += ' AND DATE(date) = ?';
            params.push(filters.date);
        }
        return db.prepare(query).all(params);
    },

    // Récupérer un article par ID
    getById: (id) => {
        return db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
    },

    // Créer un article
    create: (data) => {
        
        const query = db.prepare('INSERT INTO articles(titre, contenu, auteur, categorie, tags) VALUES (?, ?, ?, ?, ?)');
        return query.run(data.titre, data.contenu, data.auteur, data.categorie, data.tags);
    },

    // Modifier un article
    update: (id, data) => {
        
        const query = db.prepare('UPDATE articles SET titre = ?, contenu = ?, categorie = ?, tags = ? WHERE id = ?');
        return query.run(data.titre, data.contenu, data.categorie, data.tags, id);
    },

    // Supprimer un article
    delete: (id) => { 
        return db.prepare('DELETE FROM articles WHERE id = ?').run(id);
    },

    // Rechercher un article
    search: (query) => {
        
        return db.prepare('SELECT * FROM articles WHERE titre LIKE ?').all(`%${query}%`);
    }
};

module.exports = Article; 