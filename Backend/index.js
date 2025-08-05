const express = require('express');
const app = express();
require('dotenv').config();
const connectDB = require('./config/db');
const port = process.env.PORT || 5000;
const authRoutes = require('./routes/authRoute');
const cors = require('cors');
const cookieParser = require("cookie-parser");
const postRoutes = require('./routes/postRoute');

// Database connection
connectDB();

//Middleware setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true // to allow cookies / sessions
}));

// Routes setup
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);


// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

