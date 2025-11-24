const Nota = require('../models/Nota');
const Estudiante = require('../models/Estudiante');
const Materia = require('../models/Materia');

const notasController = {
  create: (req, res) => {
    const { estudiante_id, materia_id, nota } = req.body;

    if (!estudiante_id || !materia_id || nota === undefined || nota === null) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    if (nota < 0 || nota > 100) {
      return res.status(400).json({ error: 'La nota debe estar entre 0 y 100' });
    }

    Estudiante.getById(estudiante_id, (errEst, resultsEst) => {
      if (errEst || resultsEst.length === 0) {
        return res.status(400).json({ error: 'El estudiante no existe' });
      }

      Materia.getById(materia_id, (errMat, resultsMat) => {
        if (errMat || resultsMat.length === 0) {
          return res.status(400).json({ error: 'La materia no existe' });
        }

        Nota.create({ estudiante_id, materia_id, nota }, (err, results) => {
          if (err) {
            return res.status(500).json({ error: 'Error al registrar la nota' });
          }
          res.status(201).json({ message: 'Nota registrada exitosamente', id: results.insertId });
        });
      });
    });
  },

  getByEstudiante: (req, res) => {
    const { id } = req.params;

    Nota.getByEstudiante(id, (err, notas) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener notas' });
      }

      Nota.getPromedioByEstudiante(id, (errProm, resultsProm) => {
        if (errProm) {
          return res.status(500).json({ error: 'Error al calcular promedio' });
        }

        const promedio = resultsProm[0].promedio || 0;
        
        res.json({
          estudiante_id: id,
          notas: notas,
          promedio: parseFloat(promedio).toFixed(2)
        });
      });
    });
  }
};

module.exports = notasController;