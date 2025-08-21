const db = require('../db');

exports.getBarangMasuk = (req, res) => {
  db.query('SELECT * FROM barang_masuk ORDER BY tanggal DESC', (err, results) => {
    if (err) return res.status(500).json({ error: 'Gagal ambil data' });
    res.json(results);
  });
};

exports.addBarangMasuk = (req, res) => {
  const {
    status, kapasitas, bahan, supplier,
    keterangan = '', tanggal, qty, harga, total
  } = req.body;

  if (!status || !kapasitas || !bahan || !supplier || !tanggal || !qty || !harga || !total) {
    return res.status(400).json({ message: 'Data tidak lengkap' });
  }

  const sql = `
    INSERT INTO barang_masuk
    (status, kapasitas, bahan, supplier, keterangan, tanggal, qty, harga, total)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [status, kapasitas, bahan, supplier, keterangan, tanggal, qty, harga, total];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json({ message: 'Gagal menyimpan data', error: err });
    res.json({ message: 'Data berhasil disimpan', id: result.insertId });
  });
};

exports.deleteBarangMasuk = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM barang_masuk WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Gagal menghapus data' });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Data tidak ditemukan' });
    }
    res.json({ message: 'Data berhasil dihapus' });
  });
};
