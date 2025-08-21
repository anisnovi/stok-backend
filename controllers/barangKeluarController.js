const db = require('../db');

exports.addBarangKeluar = (req, res) => {
  const { status, kapasitas, bahan, tujuan, kendaraan, tanggal, qty, harga, total } = req.body;

  if (!status || !kapasitas || !qty || !harga) {
    return res.status(400).json({ message: 'Data tidak lengkap' });
  }

  const sql = `
    INSERT INTO barang_keluar 
    (status, kapasitas, bahan, tujuan, kendaraan, tanggal, qty, harga, total) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [status, kapasitas, bahan, tujuan, kendaraan, tanggal, qty, harga, total];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Gagal simpan ke database:', err);
      return res.status(500).json({ message: 'Gagal menyimpan ke database' });
    }

    res.status(201).json({ message: 'Barang keluar berhasil disimpan', data: { id: result.insertId, ...req.body } });
  });
};

exports.getBarangKeluar = (req, res) => {
  db.query('SELECT * FROM barang_keluar ORDER BY tanggal DESC', (err, result) => {
    if (err) {
      console.error('Gagal ambil data:', err);
      return res.status(500).json({ message: 'Gagal mengambil data dari database' });
    }

    res.json(result);
  });
};

exports.deleteBarangKeluar = (req, res) => {
  const id = parseInt(req.params.id);
  db.query('DELETE FROM barang_keluar WHERE id = ?', [id], (err, result) => {
    if (err) {
      console.error('Gagal hapus data:', err);
      return res.status(500).json({ message: 'Gagal menghapus data dari database' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Data tidak ditemukan' });
    }

    res.json({ message: 'Data berhasil dihapus' });
  });
};
