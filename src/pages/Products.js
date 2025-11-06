// src/pages/Products.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css'; // Pastikan ini ../App.css

// GANTI NAMA FOLDER BACKEND ANDA DI SINI
const API_URL = 'http://localhost/[nim-nama]-ims-backend/api/products.php';

// Pastikan nama fungsi adalah "Products"
function Products() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    sku: '',
    product_name: '',
    category_id: 1,
    unit: 'pcs'
  });

  // --- FUNGSI-FUNGSI YANG HILANG ---
  // (Anda lupa menyalin bagian ini sebelumnya)

  // 1. FUNGSI UNTUK MEMBACA (READ / GET)
  const fetchProducts = async () => {
    try {
      const response = await axios.get(API_URL);
      // Cek apakah data adalah array, jika tidak, set ke array kosong
      setProducts(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]); // Set ke array kosong jika ada error
    }
  };

  // 2. FUNGSI UNTUK MEMBUAT (CREATE / POST)
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try {
      const response = await axios.post(API_URL, formData);
      console.log(response.data);
      fetchProducts();
      setFormData({ sku: '', product_name: '', category_id: 1, unit: 'pcs' });
    } catch (error) {
      console.error("Error creating product:", error);
    }
  };

  // 3. FUNGSI UNTUK MENGHAPUS (DELETE)
  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
      try {
        const response = await axios.delete(`${API_URL}?id=${id}`);
        console.log(response.data);
        fetchProducts();
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  // 4. FUNGSI UNTUK FORM INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // 5. PANGGIL SAAT HALAMAN DIBUKA
  useEffect(() => {
    fetchProducts();
  }, []);

  // --- TAMPILAN HTML (JSX) ---
  return (
    <div className="container-content"> {/* Ganti class menjadi 'container-content' */}
      <h1>Manajemen Produk</h1>
      
      {/* FORM TAMBAH PRODUK (CREATE) */}
      <form onSubmit={handleSubmit} className="product-form">
        <h3>Tambah Produk Baru</h3>
        <input
          type="text"
          name="sku"
          placeholder="SKU (cth: EL-001)"
          value={formData.sku}
          onChange={handleChange}
          required
        />
        <input
          type-="text"
          name="product_name"
          placeholder="Nama Produk"
          value={formData.product_name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="category_id"
          placeholder="ID Kategori"
          value={formData.category_id}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="unit"
          placeholder="Satuan (cth: pcs)"
          value={formData.unit}
          onChange={handleChange}
          required
        />
        <button type="submit">Tambah</button>
      </form>

      {/* TABEL DAFTAR PRODUK (READ & DELETE) */}
      <h2>Daftar Produk</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>SKU</th>
            <th>Nama Produk</th>
            <th>Kategori ID</th>
            <th>Satuan</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {/* Cek jika products adalah array dan panjangnya > 0 */}
          {Array.isArray(products) && products.length > 0 ? (
            products.map(product => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.sku}</td>
                <td>{product.product_name}</td>
                <td>{product.category_id}</td>
                <td>{product.unit}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(product.id)}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">Tidak ada data produk. Silakan tambahkan.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

// Pastikan ekspornya "Products"
export default Products;