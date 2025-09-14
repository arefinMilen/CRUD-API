const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
   res.send("Hi Node API this is Arefin from bangladesh 2.0");

});

app.get('/api/products', async (req, res) => {
    try{
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error){
        res.status(500).json({message: error.message});
    }
});

app.get('/api/product/:id', async (req, res) => {
    
    try {
        const {id} = req.params;
        const product =await Product.findById(id);
        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({message: error.message});
    }
});


app.post('/api/products', async (req, res) => {
    try{
        console.log('received data:', req.body); // Log incoming data
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        console.log('Error details:', error); // Log detailed error
        res.status(500).json({message: error.message});
    }
});

//update a product
app.put('/api/product/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const product =  await Product.findByIdAndUpdate(id, req.body);
        if(!product){
            return res.status(404).json({message: "cannot found any product"});
        }
        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);
    }
    catch (error) {
        res.status(500).json({message: error.message});
    }
});

//delete a product
app.delete('/api/product/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const product = await Product.findByIdAndDelete(id);
        if (!product){
            return res.status(404).json({message: "cannot found any product"});
        } 
        res.status(200).json({message: "product deleted successfully"});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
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