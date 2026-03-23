const express = require('express');
const ProductController = require('../controllers/Product.controller');
const router = express.Router();

//Get all product
router.get('/', ProductController.getAll.bind(ProductController));

//Get product Detail
router.get('/:id', ProductController.getById.bind(ProductController));

//Post create new product
router.post('/', ProductController.create.bind(ProductController));

// PUT update product
router.put('/:id', ProductController.update.bind(ProductController));

// DELETE product
router.delete('/:id', ProductController.delete.bind(ProductController));

module.exports = router;