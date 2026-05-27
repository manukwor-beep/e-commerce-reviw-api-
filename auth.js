const requireAuth = (role) => {
    return (req, res, next) => {
        const userRole = req.headers['x-user-role']; // Mock auth tokens
        const userId = req.headers['x-user-id'];

        if (!userId) {
            return res.status(401).json({ error: "Authentication required. Please log in." });
        }
        if (role && userRole !== role) {
            return res.status(403).json({ error: "Access denied. Insufficient permissions." });
        }
        
        req.user = { id: userId, role: userRole };
        next();
    };
};

module.exports = { requireAuth };
