const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();

app.use(cookieParser());

app.use((req, res, next) => {
    console.log("Request Received");
    next();
});

app.get('/', (req, res) => {
    res.json({
        "success": true,
        "message": "Welcome to Express Server"
    });
});

const userController = (req, res) => {
    res.json({
        "name": "John Doe",
        "role": "Student"
    });
};

app.get('/user', userController);

app.get('/login', (req, res) => {
    res.cookie('user', 'john', { httpOnly: true });
    res.send("Cookie has been set!");
});

app.listen(3000);