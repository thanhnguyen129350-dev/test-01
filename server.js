const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.json({
        name: "Thanh",
        age: 25,
        address: "Hanoi",
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});