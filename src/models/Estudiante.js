const db = require('../database/config');

class Estudiante {
  static getAll(callback) {
    db.query('SELECT * FROM estudiantes ORDER BY nombre', callback);
  }

  static getById(id, callback) {
    db.query('SELECT * FROM estudiantes WHERE id = ?', [id], callback);
  }

  static create(estudianteData, callback) {
    const { nombre, ci, email } = estudianteData;
    db.query(
      'INSERT INTO estudiantes (nombre, ci, email) VALUES (?, ?, ?)',
      [nombre, ci, email],
      callback
    );
  }

  static getByCi(ci, callback) {
    db.query('SELECT * FROM estudiantes WHERE ci = ?', [ci], callback);
  }

  static update(id, estudianteData, callback) {
    const { nombre, ci, email } = estudianteData;
    db.query(
      'UPDATE estudiantes SET nombre = ?, ci = ?, email = ? WHERE id = ?',
      [nombre, ci, email, id],
      callback
    );
  }

  static delete(id, callback) {
    db.query('DELETE FROM estudiantes WHERE id = ?', [id], callback);
  }

  static hasNotes(id, callback) {
    db.query('SELECT COUNT(*) as count FROM notas WHERE estudiante_id = ?', [id], callback);
  }
}

module.exports = Estudiante;