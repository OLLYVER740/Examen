const Estudiante = require('../models/Estudiante');

const estudiantesController = {
  getAll: (req, res) => {
    Estudiante.getAll((err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener estudiantes' });
      }
      res.json(results);
    });
  },

  getById: (req, res) => {
    const { id } = req.params;
    Estudiante.getById(id, (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener estudiante' });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Estudiante no encontrado' });
      }
      res.json(results[0]);
    });
  },

  create: (req, res) => {
    const { nombre, ci, email } = req.body;

    // Validaciones completas
    const errors = [];

    if (!nombre || nombre.trim().length === 0) {
      errors.push('El nombre es obligatorio');
    } else if (nombre.trim().length < 2) {
      errors.push('El nombre debe tener al menos 2 caracteres');
    }

    if (!ci || ci.trim().length === 0) {
      errors.push('La cédula es obligatoria');
    } else if (!/^\d{5,15}$/.test(ci.trim())) {
      errors.push('La cédula debe contener solo números (5-15 dígitos)');
    }

    if (!email || email.trim().length === 0) {
      errors.push('El email es obligatorio');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.push('El formato del email no es válido');
    }

    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const estudianteData = {
      nombre: nombre.trim(),
      ci: ci.trim(),
      email: email.trim()
    };

    // Verificar si el CI ya existe
    Estudiante.getByCi(estudianteData.ci, (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al verificar CI' });
      }

      if (results.length > 0) {
        return res.status(400).json({ error: 'El CI ya está registrado' });
      }

      // Crear el estudiante
      Estudiante.create(estudianteData, (err, results) => {
        if (err) {
          return res.status(500).json({ error: 'Error al registrar estudiante' });
        }
        res.status(201).json({ 
          message: 'Estudiante registrado exitosamente', 
          id: results.insertId 
        });
      });
    });
  },

  // NUEVO: Actualizar estudiante
  update: (req, res) => {
    const { id } = req.params;
    const { nombre, ci, email } = req.body;

    // Validaciones completas
    const errors = [];

    if (!nombre || nombre.trim().length === 0) {
      errors.push('El nombre es obligatorio');
    } else if (nombre.trim().length < 2) {
      errors.push('El nombre debe tener al menos 2 caracteres');
    }

    if (!ci || ci.trim().length === 0) {
      errors.push('La cédula es obligatoria');
    } else if (!/^\d{5,15}$/.test(ci.trim())) {
      errors.push('La cédula debe contener solo números (5-15 dígitos)');
    }

    if (!email || email.trim().length === 0) {
      errors.push('El email es obligatorio');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.push('El formato del email no es válido');
    }

    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const estudianteData = {
      nombre: nombre.trim(),
      ci: ci.trim(),
      email: email.trim()
    };

    // Verificar si el CI ya existe (excluyendo el estudiante actual)
    Estudiante.getByCi(estudianteData.ci, (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al verificar CI' });
      }

      if (results.length > 0 && results[0].id != id) {
        return res.status(400).json({ error: 'El CI ya está registrado por otro estudiante' });
      }

      // Actualizar el estudiante
      Estudiante.update(id, estudianteData, (err, results) => {
        if (err) {
          return res.status(500).json({ error: 'Error al actualizar estudiante' });
        }
        if (results.affectedRows === 0) {
          return res.status(404).json({ error: 'Estudiante no encontrado' });
        }
        res.json({ message: 'Estudiante actualizado exitosamente' });
      });
    });
  },

  // NUEVO: Eliminar estudiante
  delete: (req, res) => {
    const { id } = req.params;

    // Verificar si el estudiante tiene notas
    Estudiante.hasNotes(id, (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al verificar notas' });
      }

      if (results[0].count > 0) {
        return res.status(400).json({ 
          error: 'No se puede eliminar el estudiante porque tiene notas registradas' 
        });
      }

      // Eliminar el estudiante
      Estudiante.delete(id, (err, results) => {
        if (err) {
          return res.status(500).json({ error: 'Error al eliminar estudiante' });
        }
        if (results.affectedRows === 0) {
          return res.status(404).json({ error: 'Estudiante no encontrado' });
        }
        res.json({ message: 'Estudiante eliminado exitosamente' });
      });
    });
  }
};

module.exports = estudiantesController;