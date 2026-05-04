const express = require('express');
const app = express();

app.use(express.json());

let users = [];

app.post('/register', (req, res) => {
    const { name, email } = req.body;
    const user = { id: users.length + 1, name, email };
    users.push(user);
    res.json(user);
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(3001, () => console.log('User Service running on 3001'));