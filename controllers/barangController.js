const db = require('../db');

// Ambil semua barang
exports.getBarang = (req, res) => {
  const sql = 'SELECT * FROM barang';
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Gagal mengambil data' });
    }
    res.json(results);
  });
};

// Tambah barang baru
exports.addBarang = (req, res) => {
  const { nama, satuan, qty, kapasitas, bahan, keterangan } = req.body;

  if (!nama || !satuan || !qty || !kapasitas || !bahan) {
    return res.status(400).json({ message: 'Data tidak lengkap' });
  }

  const sql = `INSERT INTO barang (nama, satuan, qty, kapasitas, bahan, keterangan)
               VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(sql, [nama, satuan, qty, kapasitas, bahan, keterangan], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Gagal menyimpan data' });
    }
    res.status(201).json({ id: result.insertId, message: 'Barang berhasil ditambahkan' });
  });
};

// Edit barang
exports.updateBarang = (req, res) => {
  const { id } = req.params;
  const { nama, satuan, qty, kapasitas, bahan, keterangan } = req.body;

  const sql = `UPDATE barang SET nama=?, satuan=?, qty=?, kapasitas=?, bahan=?, keterangan=?
               WHERE id=?`;

  db.query(sql, [nama, satuan, qty, kapasitas, bahan, keterangan, id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Gagal memperbarui data' });
    }
    res.json({ message: 'Barang berhasil diperbarui' });
  });
};

// Hapus barang
exports.deleteBarang = (req, res) => {
  const { id } = req.params;

  const sql = 'DELETE FROM barang WHERE id = ?';

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Gagal menghapus data' });
    }
    res.json({ message: 'Barang berhasil dihapus' });
  });
};
