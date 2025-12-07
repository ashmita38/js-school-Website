const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');

router.get('/photos', publicController.getPhotos);
router.get('/notices', publicController.getNotices);
router.get('/notices/:id', publicController.getNoticeById);
router.post('/contact', publicController.submitContact);

module.exports = router;
