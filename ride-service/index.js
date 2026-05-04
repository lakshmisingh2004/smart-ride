const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

let rides = [];

app.post('/ride', async (req, res) => {
    const { userId, pickup, drop } = req.body;

    try {
        // Call User Service
        await axios.get('http://user-service:3001/users');
        const ride = {
            id: rides.length + 1,
            userId,
            pickup,
            drop,
            status: "BOOKED"
        };

        rides.push(ride);
        res.json(ride);

    } catch (err) {
        res.status(500).send("User service not reachable");
    }
});

app.get('/rides', (req, res) => res.json(rides));

app.listen(3002, () => console.log('Ride Service running on 3002'));
