const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  const laporan = {
    stokAwal: { drumBaru: 0, drumBekas: 0, tandon: 0 },
    sisa: { drumBaru: 0, drumBekas: 0, tandon: 0 },
    detailMasuk: { drumBaru: 0, drumBekas: 0, tandon: 0 },
    detailKeluar: { drumBaru: 0, drumBekas: 0, tandon: 0 },
    laporanMasuk: [],
    laporanKeluar: [],
    laporanStokAwal: [],
  };

  // 1. Ambil stok awal dari tabel `barang`
  db.query('SELECT * FROM barang', (errBarang, rowsBarang) => {
    if (errBarang) {
      console.error('❌ Gagal ambil data barang:', errBarang.message);
      return res.status(500).json({ message: 'Gagal ambil data barang' });
    }

    laporan.laporanStokAwal = rowsBarang;

   rowsBarang.forEach(item => {
      const jumlah = item.qty || 0;
      const key = statusKey(item.keterangan); 
      if (laporan.stokAwal[key] !== undefined) {
        laporan.stokAwal[key] += jumlah;
      }
    });


    // 2. Ambil data barang_masuk
    db.query('SELECT * FROM barang_masuk', (errMasuk, rowsMasuk) => {
      if (errMasuk) {
        console.error('❌ Gagal ambil barang masuk:', errMasuk.message);
        return res.status(500).json({ message: 'Gagal ambil barang masuk' });
      }

      laporan.laporanMasuk = rowsMasuk;

      rowsMasuk.forEach(item => {
        const jumlah = item.jumlah || item.qty || 0;
        const key = statusKey(item.status);
        if (laporan.detailMasuk[key] !== undefined) {
          laporan.detailMasuk[key] += jumlah;
        }
      });

      // 3. Ambil data barang_keluar
      db.query('SELECT * FROM barang_keluar', (errKeluar, rowsKeluar) => {
        if (errKeluar) {
          console.error('❌ Gagal ambil barang keluar:', errKeluar.message);
          return res.status(500).json({ message: 'Gagal ambil barang keluar' });
        }

        laporan.laporanKeluar = rowsKeluar;

        rowsKeluar.forEach(item => {
          const jumlah = item.jumlah || item.qty || 0;
          const key = statusKey(item.status);
          if (laporan.detailKeluar[key] !== undefined) {
            laporan.detailKeluar[key] += jumlah;
          }
        });

        // 4. Hitung sisa akhir
        ['drumBaru', 'drumBekas', 'tandon'].forEach(key => {
          laporan.sisa[key] =
            laporan.stokAwal[key] + laporan.detailMasuk[key] - laporan.detailKeluar[key];
        });

        res.json(laporan);
      });
    });
  });
});

// Fungsi bantu ubah status ke key
function statusKey(status) {
  if (!status) return '';
  const s = status.toLowerCase();
  if (s.includes('baru')) return 'drumBaru';
  if (s.includes('bekas')) return 'drumBekas';
  if (s.includes('tandon')) return 'tandon';
  return '';
}

module.exports = router;
