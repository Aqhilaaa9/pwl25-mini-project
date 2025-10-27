// models/productsModel.js
const pool = require('../config/db');

const ProductsModel = {
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM products ORDER BY id DESC');
    return rows;
  },

  async getById(id) {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  },

  async create(product) {
    const { name, category, description, price, stock, created_at } = product;
    const [result] = await pool.query(
      `INSERT INTO products (name, category, description, price, stock, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, category, description, price, stock, created_at]
    );
    return result.insertId;
  },

  async update(id, product) {
    const { name, category, description, price, stock } = product;
    const [result] = await pool.query(
      `UPDATE products SET name=?, category=?, description=?, price=?, stock=? WHERE id=?`,
      [name, category, description, price, stock, id]
    );
    return result.affectedRows;
  },

  async remove(id) {
    const [result] = await pool.query('DELETE FROM products WHERE id=?', [id]);
    return result.affectedRows;
  }
};

module.exports = ProductsModel;
