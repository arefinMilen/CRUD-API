const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const productRoute = require('./routes/product.route.js');
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({extended: false})); // for form data check access in postman

//routes
app.use('/api/products', productRoute)

app.get('/', (req, res) => {
   res.send("Hi Node API this is Arefin from bangladesh 2.0");

});


mongoose.connect("mongodb+srv://arefin-milen:KOB5TjPTGOJCtJWH@backenddb.awprjpv.mongodb.net/CRUD-API?retryWrites=true&w=majority&appName=backendDB")
.then(() => {
    console.log("Connected to database !");
    app.listen(4000, () => {
    console.log('Server is running on port 4000');
     });
})
.catch(() => {
    console.log("Connection failed!");
});