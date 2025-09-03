const express = require('express');
const mongoose = require('mongoose');
const app = express();



app.get('/', (req, res) => {
   res.send("Hi Node API this is Arefin from bangladesh 2.0");

});


mongoose.connect("mongodb+srv://arefin-milen:KOB5TjPTGOJCtJWH@backenddb.awprjpv.mongodb.net/CRUD API?retryWrites=true&w=majority&appName=backendDB")
.then(() => {
    console.log("Connected to database !");
    app.listen(3000, () => {
    console.log('Server is running on port 3000');
     });
})
.catch(() => {
    console.log("Connection failed!");
});