function validateReviewInput(req, res, next) {
    const { rating, comment } = req.body;

    // Strict business rule verification
    if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ error: "Invalid rating. Must be an integer between 1 and 5." });
    }
    
    // Basic text sanitization validation
    if (!comment || comment.trim().length === 0) {
        return res.status(400).json({ error: "Comment field cannot be empty." });
    }

    next(); // Pass control to the next function if valid
}

module.exports = { validateReviewInput };
