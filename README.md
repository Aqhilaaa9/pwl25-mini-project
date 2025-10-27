# pwl25-mini-project

# Deskripsi
Kode ini membangun sebuah RESTful API untuk manajemen produk menggunakan Node.js, Express, dan MySQL. Struktur aplikasinya terdiri dari beberapa lapisan: server.js sebagai entry point yang mengatur middleware (logger, errorHandler) dan route utama /api/products; routes/productsRoutes.js yang mendefinisikan endpoint CRUD produk; controllers/productsController.js yang mengatur logika bisnis untuk mengambil, menambah, memperbarui, dan menghapus produk; models/productsModel.js yang menangani interaksi langsung dengan database MySQL; serta middleware tambahan seperti validate.js untuk memeriksa validitas data input dan logger.js untuk mencatat aktivitas request. Seluruh komponen ini bekerja bersama agar API dapat merespons permintaan client secara terstruktur, aman, dan mudah dikelola.

# Hasil Screanshoot
![Alt text](<Screenshot 2025-10-27 103751.png>)
![Alt text](<Screenshot 2025-10-27 103722.png>)
![Alt text](<Screenshot 2025-10-27 103703.png>)
![Alt text](<Screenshot 2025-10-27 103635.png>)