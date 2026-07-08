const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const User = require('../models/User');

async function testNoSQLInjection() {
    const mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);

    // Create a dummy user
    const user = new User({
        username: 'victim',
        email: 'victim@example.com',
        password: 'password123'
    });
    await user.save();

    console.log('User created:', user.email);

    // Simulated malicious input for login
    const maliciousEmail = { "$ne": null };

    // Attempting to find user with malicious input (simulating the route logic)
    try {
        // This simulates the logic: let user = await User.findOne({ email: String(email) });
        const emailToUse = String(maliciousEmail);
        console.log('Using email stringified:', emailToUse);
        const foundUser = await User.findOne({ email: emailToUse });
        if (foundUser) {
            console.log('VULNERABLE: Found user with NoSQL injection:', foundUser.email);
        } else {
            console.log('SAFE: No user found with malicious input');
        }
    } catch (err) {
        console.error('Error during findOne:', err.message);
    }

    await mongoose.disconnect();
    await mongoServer.stop();
}

testNoSQLInjection();
