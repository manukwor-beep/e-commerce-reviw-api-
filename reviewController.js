const reviewsTable = require('../config/database');
const cacheMemory = require('../services/cacheService');
const ReviewSchema = require('../models/Review');
const { calculateAverageRating } = require('../services/reviewService');

// Submit a new review
exports.createReview = (req, res) => {
    const { productId, rating, comment } = req.body;
    const newReview = new ReviewSchema(req.user.id, productId, rating, comment);
    
    reviewsTable.push(newReview);
    delete cacheMemory[productId]; // Clear cache optimization flag

    res.status(201).json({ message: "Review submitted. Pending moderation.", reviewId: newReview.reviewId });
};

// Moderate a review
exports.moderateReview = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const review = reviewsTable.find(r => r.reviewId === id);
    if (!review) return res.status(404).json({ error: "Review not found." });

    review.status = status;
    delete cacheMemory[review.productId]; // Drop cached data

    res.json({ message: `Review status updated to ${status}.`, review });
};

// Fetch product reviews
exports.getProductReviews = (req, res) => {
    const { productId } = req.params;

    if (cacheMemory[productId]) {
        return res.json({ source: 'cache', data: cacheMemory[productId] });
    }

    const approvedReviews = reviewsTable.filter(r => r.productId === productId && r.status === 'approved');
    const averageRating = calculateAverageRating(productId);

    const payload = {
        productId,
        averageRating,
        totalReviews: approvedReviews.length,
        reviews: approvedReviews
    };

    cacheMemory[productId] = payload; // Store to memory cache
    res.json({ source: 'database', data: payload });
};
