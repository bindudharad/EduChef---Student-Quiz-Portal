const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const dotenv = require('dotenv');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());          // Parse JSON bodies
app.use(cors());                  // Enable CORS

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/quiz', require('./routes/quizRoutes'));
app.use('/api/results', require('./routes/resultRoutes'));

// Global error handler
app.use(errorHandler);

// Root route
app.get('/', (req, res) => {
  res.send('EduChef API is running...');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
