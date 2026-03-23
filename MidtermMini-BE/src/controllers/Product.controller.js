const ProductService = require("../service/Product.service");

class ProductController {

    //Get/ products
    async getAll(req, res) {
        try {
            const queryParams = req.query;
            const products = await ProductService.getAllProducts(queryParams);
            return res.status(200).json(products);
        } catch (error) {
            return res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }

    //Get product by ID
    async getById(req, res) {
        try {
            const { id } = req.params;
            const product = await ProductService.getProductById(id);
            return res.status(200).json(product);
        } catch (error) {
            if (error.message === 'Product not found') {
                return res.status(404).json({ message: 'Product not found' }); // Trả về 404 nếu không tồn tại
            }
            return res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }

    async create(req, res) {
        try {
            const productData = req.body;

            // Validate: Không được thiếu trường bắt buộc
            if (!productData.Name || !productData.Category || productData.Price === undefined) {
                return res.status(400).json({ message: 'Name, Category, and Price are required' });
            }
            const newProduct = await ProductService.createProduct(productData);
            return res.status(201).json(newProduct); // Trả về 201 Created khi thêm mới thành công
        } catch (error) {
            // Xử lý báo lỗi nếu vi phạm ràng buộc số > 0
            if (error.message.includes('must be greater than')) {
                return res.status(400).json({ message: error.message });
            }
            return res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }

    // PUT /products/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const updatedProduct = await ProductService.updateProduct(id, req.body);
            return res.status(200).json(updatedProduct);
        } catch (error) {
            // Check nếu là lỗi không tìm thấy (404)
            if (error.message === 'Product not found') {
                return res.status(404).json({ message: 'Product not found' });
            }
            // Check nếu là lỗi vi phạm Constraint số lượng (400)
            if (error.message.includes('must be greater than')) {
                return res.status(400).json({ message: error.message });
            }
            // Các lỗi hệ thống khác
            return res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }

    // DELETE /products/:id
    async delete(req, res) {
        try {
            const { id } = req.params;
            const result = await ProductService.deleteProduct(id);
            return res.status(200).json(result);
        } catch (error) {
            // Check nếu là lỗi không tìm thấy (404)
            if (error.message === 'Product not found') {
                return res.status(404).json({ message: 'Product not found' });
            }
            // Các lỗi hệ thống khác
            return res.status(500).json({ message: 'Internal server error', error: error.message });
        }
    }
}

module.exports = new ProductController();