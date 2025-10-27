// middleware/validate.js
module.exports = {
    createValidate(req, res, next) {
      const { name, category, price, stock } = req.body;
      if (!name || !category || price === undefined || stock === undefined) {
        return res.status(400).json({ success: false, message: 'Field name, category, price, stock wajib diisi' });
      }
      // validasi angka
      if (isNaN(price) || isNaN(stock)) {
        return res.status(400).json({ success: false, message: 'price dan stock harus berupa angka' });
      }
      next();
    },
  
    updateValidate(req, res, next) {
      const { name, category, price, stock } = req.body;
      // untuk update, boleh partial, tapi jika disediakan harus valid
      if (price !== undefined && isNaN(price)) {
        return res.status(400).json({ success: false, message: 'price harus berupa angka' });
      }
      if (stock !== undefined && isNaN(stock)) {
        return res.status(400).json({ success: false, message: 'stock harus berupa angka' });
      }
      next();
    }
  };
  