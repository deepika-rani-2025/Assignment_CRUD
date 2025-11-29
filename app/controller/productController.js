const product = require('../model/product');
const path = require('path');
const fs = require('fs');


class productController {
    async createProduct(req, res) {
        try {
            const { name, price, description, category, instock } = req.body;
            const newProduct = new product({
                name,
                price,
                description,
                category,
                instock
            });
            if(req.file) {
                newProduct.image = req.file.path;
            }
            const  savedProduct = await newProduct.save();
            res.status(201).json({
                status: true,
                message: 'product created successfully',
                data: savedProduct
            });
        } catch (error) {
            res.status(500).json({
                status: false,
                message: error.message
            });
        }
    }
        async Allproduct(req, res) {
            try {
                const products = await product.find();
                if (products) {
                    res.status(200).json({
                        status: true,
                        message: 'products retrieved successfully',
                        total: products.length,
                        data: products 
                    });
                }
            } catch (error) {
                res.status(500).json({
                    message: error.message
                });
            }
        }

    async singleProduct(req, res) {
        try {
            const id = req.params.id
            const singleProduct = await product.findById(id);
            if (!singleProduct) {
                return res.status(404).json({
                    status: false,
                    message: 'product not found'
                });
            } else {
                res.status(200).json({
                    status: true,
                    message: 'product retrived successfully',
                    data: singleProduct,
                });
            } 
            } catch (error) {
                res.status(500).json({
                    status: false,
                    message: error.message
                });
            }
        }
    
        async updateproduct(req, res) {
            try {
                const id = req.params.id;
                const updatedata = req.body;
                const updatedproduct = await product.findByIdAndUpdate(id, updatedata, { new: true });
                if (updatedproduct) {
                    res.status(200).json({
                        status: true,
                        message: 'product updated successfully',
                        data: updatedproduct
                    });
                } else {
                    res.staus(404).json({
                        status: false,
                        message: 'Product not found'
                    });
                }
            } catch (error) {
                res.status(500).json({
                    status: false,
                    message: error.message
                });
            }
        }

        async deleteProduct(req, res) {
            try {
                const id = req.params.id;
                const deletedProduct = await product.findByIdAndDelete(id);
                if (deletedProduct) {
                    res.status(200).json({
                        status: true,
                        message: 'Product deleted successfully',
                    });
                }
            } catch (error) {
                res.status(500).json({
                    status: false,
                    message: error.message
                });
            }
        }
}

module.exports = new productController
