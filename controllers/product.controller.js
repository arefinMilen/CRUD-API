const { get } = require('mongoose');
const Product = require('../models/product.model.js');

const getProducts = async (req, res) => {{
    try{
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error){
        res.status(500).json({message: error.message});
    }
}}

const getProduct = async (req, res) => {
    try {
        const {id} = req.params;
        const product =await Product.findById(id);
        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

const updateProducts = async (req, res) => {
    try{
        console.log('received data:', req.body); // Log incoming data
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        console.log('Error details:', error); // Log detailed error
        res.status(500).json({message: error.message});
    }
};

const updateProdcut = async (req, res) => {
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
};

//DELETE A PRODUCT
const deleteProduct = async (req, res) => {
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
};

module.exports = {
    getProducts,
    getProduct,
    updateProducts,
    updateProdcut,
    deleteProduct
}