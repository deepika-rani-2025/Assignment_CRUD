const express = require('express');
const productController = require('../controller/productController');

const Route = express.Router()

Route.post('/create/product',productController.createProduct)
Route.get('/products',productController.Allproduct)
Route.get('/product/:id',productController.singleProduct)
Route.put('/update/product/:id',productController.updateproduct)
Route.delete('/delete/product/:id',productController.deleteProduct)

module.exports = Route