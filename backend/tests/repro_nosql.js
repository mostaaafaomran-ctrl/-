const axios = require('axios');

async function testNoSQLInjection() {
    try {
        // Try to login with a NoSQL injection payload
        const response = await axios.post('http://localhost:5000/api/auth/login', {
            email: { "$gt": "" },
            password: "wrongpassword"
        });
        console.log('Response:', response.data);
    } catch (error) {
        console.log('Error status:', error.response ? error.response.status : error.message);
        console.log('Error data:', error.response ? error.response.data : 'No data');
    }
}

// Note: This requires the server to be running and at least one user to exist.
// Since I use MongoMemoryServer, I might need a more integrated test if I can't easily start the server and keep it running.
