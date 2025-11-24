const express = require('express');
const router = express.Router();
const notasController = require('../controllers/notasController');

router.post('/', notasController.create);
router.get('/estudiante/:id', notasController.getByEstudiante);

module.exports = router;