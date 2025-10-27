-- db_init.sql
-- Buat database untuk proyek
CREATE DATABASE IF NOT EXISTS uts_products_db;
USE uts_products_db;

-- Buat tabel products (minimal 6 kolom)
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(12,2) NOT NULL,  -- kolom angka
  stock INT NOT NULL,            -- kolom angka
  created_at DATETIME NOT NULL   -- kolom tanggal
);

-- Masukkan data contoh
INSERT INTO products (name, category, description, price, stock, created_at)
VALUES
  ('Sabun A', 'Personal Care', 'Sabun mandi aroma jeruk', 12000.00, 50, '2025-10-01 08:00:00'),
  ('Buku Tulis', 'Stationery', 'Buku tulis 50 lembar', 5000.00, 200, '2025-10-05 12:00:00'),
  ('Kopi Sachet', 'Food & Beverage', 'Kopi instan 1 sachet', 3000.00, 120, '2025-10-10 09:30:00');
