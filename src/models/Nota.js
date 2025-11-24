const db = require('../database/config');

class Nota {
  static create(notaData, callback) {
    const { estudiante_id, materia_id, nota } = notaData;
    db.query(
      'INSERT INTO notas (estudiante_id, materia_id, nota) VALUES (?, ?, ?)',
      [estudiante_id, materia_id, nota],
      callback
    );
  }

  static getByEstudiante(id, callback) {
    const query = `
      SELECT n.id, n.nota, m.nombre as materia_nombre, e.nombre as estudiante_nombre
      FROM notas n
      INNER JOIN materias m ON n.materia_id = m.id
      INNER JOIN estudiantes e ON n.estudiante_id = e.id
      WHERE n.estudiante_id = ?
    `;
    db.query(query, [id], callback);
  }

  static getPromedioByEstudiante(id, callback) {
    const query = 'SELECT AVG(nota) as promedio FROM notas WHERE estudiante_id = ?';
    db.query(query, [id], callback);
  }
}

module.exports = Nota;