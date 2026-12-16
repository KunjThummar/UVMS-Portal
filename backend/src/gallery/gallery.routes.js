const express = require('express');
const multer = require('multer');
const router = express.Router();

const {
  listImages,
  getImageBinary,
  uploadImage,
  deleteImage,
} = require('./gallery.controller');

const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB max per image
  },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, and WEBP images are allowed'));
    }
  },
});

const handleUpload = (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || 'Invalid image upload',
      });
    }
    next();
  });
};

// Public routes
router.get('/', listImages);
router.get('/:id/image', getImageBinary);

// Admin-only routes
router.post('/', authenticate, authorize('admin'), handleUpload, uploadImage);
router.delete('/:id', authenticate, authorize('admin'), deleteImage);

module.exports = router;
