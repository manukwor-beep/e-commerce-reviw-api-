const express = require('express');
const reviewRoutes = require('./routes/reviewRoutes');

const app = express();
app.use(express.json()); // Body parser execution middleware

// Initialize clean routing schemas
app.use('/api', reviewRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Backend Active: Server is currently listening on port ${PORT}`);
});
