const express = require('express');
const router = express.Router();
const barangKeluarController = require('../controllers/barangKeluarController');

// Gunakan controller yang menyimpan ke database
router.post('/', barangKeluarController.addBarangKeluar);
router.get('/', barangKeluarController.getBarangKeluar);
router.delete('/:id', barangKeluarController.deleteBarangKeluar);

module.exports = router;
