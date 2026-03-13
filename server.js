 const express = require('express');
const path = require('path'); 
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
 
let storedName = "";

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
 
app.post('/submit', (req, res) => {
    storedName = req.body.username;
    
    res.redirect('/greeting');
});

 
app.get('/greeting', (req, res) => {
    
    res.send(`
        <!DOCTYPE html>
        <html>
        <head><title>Greeting</title></head>
        <body>
            <h1>Hello, ${storedName}!</h1>
            <br><br>
            <a href="/">Go Back</a>
        </body>
        </html>
    `);
});
 
app.listen(port, () => {
    console.log(`Server is running! Open http://localhost:${port} in your browser.`);
});