const express = require('express');
const router = express.Router();
const {
  getBarangMasuk,
  addBarangMasuk,
  deleteBarangMasuk
} = require('../controllers/barangMasukController');

router.get('/', getBarangMasuk);
router.post('/', addBarangMasuk);
router.delete('/:id', deleteBarangMasuk);

module.exports = router;
