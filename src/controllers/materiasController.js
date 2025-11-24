const Materia = require('../models/Materia');

const materiasController = {
  getAll: (req, res) => {
    Materia.getAll((err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener materias' });
      }
      res.json(results);
    });
  }
};

module.exports = materiasController;