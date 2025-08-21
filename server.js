const db = require('./db'); 
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Tambahkan setelah app.use(cors())
app.use((req, res, next) => {
  console.log(`📥 ${req.method} ${req.url}`);
  console.log('Body:', req.body);
  next();
});


//routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/login', authRoutes);

const barangRoutes = require('./routes/barangRoutes');
app.use('/api/barang', barangRoutes);

const barangmasukRoutes = require('./routes/barang-masukRoutes');
app.use('/api/barang-masuk', barangmasukRoutes);

const barangKeluarRoutes = require('./routes/barang-keluarRoutes');
app.use('/api/barang-keluar', barangKeluarRoutes);

const laporanRoutes = require('./routes/laporanRoutes');
app.use('/api/laporan', laporanRoutes);



// Tes route
app.get('/', (req, res) => {
  res.send('✅ API stok drum bekas aktif!');
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`🚀 Server jalan di http://localhost:${PORT}`);
});
