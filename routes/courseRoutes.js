const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getAllCourses,
  getCourseById,
  createCourse,
  enrollCourse,
  getCourseReviews,
  addCourseReview
} = require('../controllers/courseController');

// Routes publiques
router.get('/', getAllCourses);
router.get('/:id', getCourseById);
router.get('/:id/reviews', getCourseReviews);

// Routes protégées
router.post('/', protect, createCourse);
router.post('/:id/enroll', protect, enrollCourse);
router.post('/:id/reviews', protect, addCourseReview);


module.exports = router;