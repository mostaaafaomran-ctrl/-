const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const startServer = async () => {
    // SECURITY FIX: Ensure JWT_SECRET is set
    if (!process.env.JWT_SECRET) {
        console.error('CRITICAL ERROR: JWT_SECRET environment variable is not set.');
        process.exit(1);
    }

    let mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ezolve-world';

    if (process.env.NODE_ENV !== 'production') {
        const mongoServer = await MongoMemoryServer.create();
        mongoUri = mongoServer.getUri();
        console.log('Using MongoMemoryServer at:', mongoUri);
    }

    try {
        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Could not connect to MongoDB', err);
    }

    // Import Routes
    app.use('/api/auth', require('./routes/auth'));
    app.use('/api/user', require('./routes/user'));
    app.use('/api/market', require('./routes/market'));
    app.use('/api/explore', require('./routes/explore'));
    app.use('/api/auction', require('./routes/auction'));

    app.get('/', (req, res) => {
      res.send('Ezolve World API is running...');
    });

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
