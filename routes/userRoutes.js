const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getProfile,
  updateProfile,
  getMyReviews,
  deleteReview
} = require('../controllers/userController');

// Toutes les routes nécessitent une authentification
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/my-reviews', protect, getMyReviews);
router.delete('/reviews/:reviewId', protect, deleteReview);

module.exports = router;

