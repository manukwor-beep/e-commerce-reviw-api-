const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { requireAuth } = require('../middlewares/auth');
const { validateReviewInput } = require('../middlewares/validation');

// Map network URI paths to their controller actions
router.post('/reviews', requireAuth(), validateReviewInput, reviewController.createReview);
router.patch('/reviews/:id/moderation', requireAuth('moderator'), reviewController.moderateReview);
router.get('/products/:productId/reviews', reviewController.getProductReviews);

module.exports = router;
