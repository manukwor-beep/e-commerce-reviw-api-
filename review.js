class ReviewSchema {
    constructor(userId, productId, rating, comment) {
        this.reviewId = `rev_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
        this.userId = userId;       
        this.productId = productId;   
        this.rating = Number(rating); 
        this.comment = comment;
        this.status = 'pending';     // Default state before moderation
        this.createdAt = new Date();
    }
}

module.exports = ReviewSchema;
