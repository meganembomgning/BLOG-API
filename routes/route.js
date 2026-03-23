const express = require('express');
const router = express.Router();
const controller = require('../controleurs/Blogcontroleur'); 

// Recherche d'un article
router.get('/search', controller.searchArticles);
// Récupérer tous les articles
router.get('/', controller.getArticles);
// Récupérer un article par ID
router.get('/:id', controller.getArticleById);
// Créer un article
router.post('/', controller.createArticle);
// Modifier un article
router.put('/:id', controller.updateArticle);
// Supprimer un article
router.delete('/:id', controller.deleteArticle);

module.exports = router;