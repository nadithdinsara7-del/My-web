const express = require('express');
const app = express();
const path = require('path');

app.use(express.urlencoded({ extended: true }));

// GET - serve the welcome form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// POST - receive name and redirect
app.post('/greet', (req, res) => {
    const name = req.body.name;
    res.redirect(`/greeting?name=${name}`);
});

// GET - display greeting
app.get('/greeting', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'greeting.html'));
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});