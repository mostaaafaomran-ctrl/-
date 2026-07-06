const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function runTest() {
    try {
        console.log('--- Starting Security Test: Negative Transfer Vulnerability ---');

        // Register two users
        const timestamp = Date.now();
        const user1 = await axios.post(`${API_URL}/auth/register`, {
            username: `alice_${timestamp}`,
            email: `alice_${timestamp}@example.com`,
            password: 'password123'
        });
        const token1 = user1.data.token;

        const user2 = await axios.post(`${API_URL}/auth/register`, {
            username: `bob_${timestamp}`,
            email: `bob_${timestamp}@example.com`,
            password: 'password123'
        });
        const token2 = user2.data.token;

        console.log(`Registered ${user1.data.token ? 'Alice' : 'failed'} and ${user2.data.token ? 'Bob' : 'failed'}`);

        // Alice starts with 100 coins (default)
        // Bob starts with 100 coins (default)

        // Bob attempts to transfer -500 coins to Alice
        console.log('Bob attempts to transfer -500 coins to Alice...');
        try {
            const res = await axios.post(`${API_URL}/user/transfer`, {
                recipientUsername: `alice_${timestamp}`,
                amount: -500
            }, {
                headers: { 'x-auth-token': token2 }
            });
            console.log('FAILURE: Negative transfer was NOT blocked!');
            process.exit(1);
        } catch (err) {
            if (err.response && err.response.data && err.response.data.msg === 'Invalid transfer amount') {
                console.log('SUCCESS: Negative transfer blocked with correct error message.');
            } else {
                console.log('FAILURE: Request failed but not with expected error.');
                console.log(err.response ? err.response.data : err.message);
                process.exit(1);
            }
        }

        // Bob attempts to transfer 50 coins to Alice (should work)
        console.log('Bob transfers 50 coins to Alice...');
        await axios.post(`${API_URL}/user/transfer`, {
            recipientUsername: `alice_${timestamp}`,
            amount: 50
        }, {
            headers: { 'x-auth-token': token2 }
        });

        // Get final balances
        const aliceFinal = await axios.get(`${API_URL}/user/me`, { headers: { 'x-auth-token': token1 } });
        const bobFinal = await axios.get(`${API_URL}/user/me`, { headers: { 'x-auth-token': token2 } });

        console.log(`Final balances - Alice: ${aliceFinal.data.coins}, Bob: ${bobFinal.data.coins}`);

        if (aliceFinal.data.coins === 150 && bobFinal.data.coins === 50) {
            console.log('SUCCESS: Legitimate transfer works correctly.');
        } else {
            console.log('FAILURE: Final balances are incorrect.');
            process.exit(1);
        }

        console.log('--- All Security Tests Passed ---');
        process.exit(0);

    } catch (err) {
        console.error('Test Error:', err.response ? err.response.data : err.message);
        process.exit(1);
    }
}

runTest();
