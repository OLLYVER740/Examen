const db = require('../database/config');

class Materia {
  static getAll(callback) {
    db.query('SELECT * FROM materias', callback);
  }

  static getById(id, callback) {
    db.query('SELECT * FROM materias WHERE id = ?', [id], callback);
  }
}

module.exports = Materia;