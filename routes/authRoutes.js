const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../db'); // koneksi database

router.post('/', (req, res) => {
  const { username, password } = req.body;

  // Cek user di database
  db.query('SELECT * FROM users WHERE username = ?', [username], async (err, results) => {
    if (err) {
      console.error('Error query:', err);
      return res.status(500).json({ message: 'Server error' });
    }

    if (results.length === 0) {
      return res.status(401).json({ message: 'Username tidak ditemukan' });
    }

    const user = results[0];

    // Bandingkan password input dengan password hash di database
    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return res.status(401).json({ message: 'Password salah' });
    }

    // Jika cocok, kirim respon berhasil
    res.json({
      message: 'Login berhasil',
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  });
});

module.exports = router;
