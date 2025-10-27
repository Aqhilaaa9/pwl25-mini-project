// controllers/productsController.js
const ProductsModel = require('../models/productsModel');

const ProductsController = {
  async getAll(req, res, next) {
    try {
      const products = await ProductsModel.getAll();
      res.json({ success: true, data: products });
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const id = req.params.id;
      const product = await ProductsModel.getById(id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
      res.json({ success: true, data: product });
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      // created_at bisa di-provide oleh client atau default di server
      const { name, category, description, price, stock, created_at } = req.body;
      const createdAt = created_at || new Date();
      const insertId = await ProductsModel.create({
        name, category, description, price, stock, created_at: createdAt
      });
      const createdProduct = await ProductsModel.getById(insertId);
      res.status(201).json({ success: true, data: createdProduct });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const id = req.params.id;
      // cek dulu ada tidak
      const product = await ProductsModel.getById(id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      const { name, category, description, price, stock } = req.body;
      await ProductsModel.update(id, { name, category, description, price, stock });
      const updated = await ProductsModel.getById(id);
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const id = req.params.id;
      const product = await ProductsModel.getById(id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      await ProductsModel.remove(id);
      res.json({ success: true, message: 'Product deleted' });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = ProductsController;
