import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

// --- PERUBAHAN 1: URL API ---
const API_URL = 'http://localhost/[nim-nama]-ims-backend/api/suppliers.php';

function Suppliers() { // <-- Nama fungsi diubah
  const [suppliers, setSuppliers] = useState([]); // <-- Nama state diubah
  
  // --- PERUBAHAN 2: State Form ---
  const [formData, setFormData] = useState({
    supplier_name: '',
    contact_person: '',
    phone: '',
    address: ''
  });

  // --- PERUBAHAN 3: Fungsi Fetch ---
  const fetchSuppliers = async () => {
    try {
      const response = await axios.get(API_URL);
      setSuppliers(response.data); // <-- Nama state diubah
    } catch (error) {
      console.error("Error fetching suppliers:", error);
    }
  };

  // --- PERUBAHAN 4: Fungsi Submit ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, formData);
      fetchSuppliers(); // <-- Panggil fungsi baru
      setFormData({ supplier_name: '', contact_person: '', phone: '', address: '' }); // <-- Reset form
    } catch (error) {
      console.error("Error creating supplier:", error);
    }
  };

  // --- PERUBAHAN 5: Fungsi Delete ---
  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus supplier ini?")) {
      try {
        await axios.delete(`${API_URL}?id=${id}`);
        fetchSuppliers(); // <-- Panggil fungsi baru
      } catch (error) {
        console.error("Error deleting supplier:", error);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  useEffect(() => {
    fetchSuppliers(); // <-- Panggil fungsi baru
  }, []);

  // --- PERUBAHAN 6: Tampilan JSX ---
  return (
    <div className="container">
      <h1>Manajemen Supplier</h1>
      
      <form onSubmit={handleSubmit} className="product-form">
        <h3>Tambah Supplier Baru</h3>
        <input
          type="text"
          name="supplier_name"
          placeholder="Nama Supplier"
          value={formData.supplier_name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contact_person"
          placeholder="Nama Kontak"
          value={formData.contact_person}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Telepon"
          value={formData.phone}
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          placeholder="Alamat"
          value={formData.address}
          onChange={handleChange}
        />
        <button type="submit">Tambah</button>
      </form>

      <h2>Daftar Supplier</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Supplier</th>
            <th>Kontak</th>
            <th>Telepon</th>
            <th>Alamat</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.length > 0 ? (
            suppliers.map(supplier => (
              <tr key={supplier.id}>
                <td>{supplier.id}</td>
                <td>{supplier.supplier_name}</td>
                <td>{supplier.contact_person}</td>
                <td>{supplier.phone}</td>
                <td>{supplier.address}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(supplier.id)}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">Tidak ada data supplier.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Suppliers;