const reviewsTable = require('../config/database');

function calculateAverageRating(productId) {
    const productReviews = reviewsTable.filter(r => r.productId === productId && r.status === 'approved');
    if (productReviews.length === 0) return 0;
    
    const sum = productReviews.reduce((acc, current) => acc + current.rating, 0);
    return parseFloat((sum / productReviews.length).toFixed(2));
}

module.exports = { calculateAverageRating };
