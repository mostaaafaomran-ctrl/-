const axios = require('axios');

async function testTransferVulnerability() {
    const baseUrl = 'http://localhost:5000/api';

    try {
        // 1. Register two users
        console.log('Registering user1...');
        const user1Res = await axios.post(`${baseUrl}/auth/register`, {
            username: 'user1' + Date.now(),
            email: 'user1' + Date.now() + '@example.com',
            password: 'password123'
        });
        const token1 = user1Res.data.token;

        console.log('Registering user2...');
        const user2Res = await axios.post(`${baseUrl}/auth/register`, {
            username: 'user2' + Date.now(),
            email: 'user2' + Date.now() + '@example.com',
            password: 'password123'
        });
        const token2 = user2Res.data.token;
        const user2Username = (await axios.get(`${baseUrl}/user/me`, { headers: { 'x-auth-token': token2 } })).data.username;
        const user1Username = (await axios.get(`${baseUrl}/user/me`, { headers: { 'x-auth-token': token1 } })).data.username;

        // Give user1 some coins
        await axios.post(`${baseUrl}/user/daily`, {}, { headers: { 'x-auth-token': token1 } });
        let user1Profile = await axios.get(`${baseUrl}/user/me`, { headers: { 'x-auth-token': token1 } });
        const initialCoins1 = user1Profile.data.coins;
        console.log('User1 initial coins:', initialCoins1);

        // Give user2 some coins
        await axios.post(`${baseUrl}/user/daily`, {}, { headers: { 'x-auth-token': token2 } });
        let user2Profile = await axios.get(`${baseUrl}/user/me`, { headers: { 'x-auth-token': token2 } });
        const initialCoins2 = user2Profile.data.coins;
        console.log('User2 initial coins:', initialCoins2);

        // 2. Exploit: Transfer negative amount
        console.log('User1 attempting to transfer -50 to User2...');
        try {
            await axios.post(`${baseUrl}/user/transfer`, {
                recipientUsername: user2Username,
                amount: -50
            }, { headers: { 'x-auth-token': token1 } });
        } catch (err) {
            console.log('Negative transfer failed:', err.response?.data?.msg);
        }

        user1Profile = await axios.get(`${baseUrl}/user/me`, { headers: { 'x-auth-token': token1 } });
        if (user1Profile.data.coins > initialCoins1) {
            console.error('FAIL: User1 coins increased after negative transfer!');
        } else {
            console.log('SUCCESS: Negative transfer blocked.');
        }

        // 3. Exploit: Self-transfer
        console.log('User1 attempting to transfer 50 to themselves...');
        try {
            await axios.post(`${baseUrl}/user/transfer`, {
                recipientUsername: user1Username,
                amount: 50
            }, { headers: { 'x-auth-token': token1 } });
        } catch (err) {
            console.log('Self-transfer failed:', err.response?.data?.msg);
        }

        user1Profile = await axios.get(`${baseUrl}/user/me`, { headers: { 'x-auth-token': token1 } });
        if (user1Profile.data.coins !== initialCoins1) {
             console.error('FAIL: User1 coins changed after self-transfer!');
        } else {
            console.log('SUCCESS: Self-transfer blocked.');
        }

    } catch (error) {
        console.error('Test failed:', error.response?.data || error.message);
    }
}

testTransferVulnerability();
