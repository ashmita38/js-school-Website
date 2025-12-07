const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Login route (no auth required)
router.post('/login', adminController.login);

// Protected routes (auth required)
router.use(auth.verifyToken);

// Photo Gallery Management
router.post('/upload-photo', upload.single('photo'), adminController.uploadPhoto);
router.get('/photos', adminController.getPhotos);
router.delete('/photos/:id', adminController.deletePhoto);

// Notices & Events Management
router.post('/notices-events', adminController.createNoticeEvent);
router.get('/notices-events', adminController.getNoticesEvents);
router.delete('/notices-events/:id', adminController.deleteNoticeEvent);

// Contact Submissions
router.get('/contacts', adminController.getContacts);
router.delete('/contacts/:id', adminController.deleteContact);

module.exports = router;
