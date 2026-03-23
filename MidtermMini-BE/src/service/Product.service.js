const { AppDataSource } = require("../../src/infrastructure/database/data-source");
const Product = require("../entities/Product.entity");
const { v7: uuidv7 } = require('uuid');
const { Like } = require('typeorm');

class ProductService {
    constructor() {
        this.productRepository = AppDataSource.getRepository(Product);
    }

    //===========SERVICE TO GET ALL PRODUCT==========
    async getAllProducts(query = {}) {
        const { category, search } = query;
        let whereCondition = {};

        if (category) {
            whereCondition.Category = category;
        }

        if (search) {
            whereCondition.Name = Like(`%${search}%`);
        }

        return await this.productRepository.find({
            where: whereCondition
        });
    }

    //==========SERVICE TO GET PRODUCT BY ID==========
    async getProductById(id) {
        const product = await this.productRepository.findOne({ where: { ProductId: id } });

        if (!product) {
            throw new Error('Product not Found!');
        }

        return product;
    }

    //==========SERVICE TO CREATE NEW PRODUCT==========
    async createProduct(data) {
        // Validate các ràng buộc CHECK từ database 
        if (data.Price <= 0) {
            throw new Error('Price must be greater than 0');
        }

        if (data.Stock < 0) {
            throw new Error('Stock must be greater than or equal to 0');
        }

        const newProduct = this.productRepository.create({
            ProductId: uuidv7(), // Sử dụng UUIDv7 thay cho ID tự tăng
            Name: data.Name,
            Category: data.Category,
            Price: data.Price,
            Image: data.Image || null,
            Stock: data.Stock !== undefined ? data.Stock : 0
        });

        return await this.productRepository.save(newProduct);

    }

    //==========SERVICE TO UPDATE PRODUCT==========
    async updateProduct(id, data) {
        // Tìm sản phẩm hiện tại
        const product = await this.productRepository.findOne({ where: { ProductId: id } });
        
        if (!product) {
            throw new Error('Product not found');
        }
        // Validate các ràng buộc CHECK (nếu data được thay đổi)
        if (data.Price !== undefined && data.Price <= 0) {
            throw new Error('Price must be greater than 0');
        }
        if (data.Stock !== undefined && data.Stock < 0) {
            throw new Error('Stock must be greater than or equal to 0');
        }
        // Cập nhật từng trường nếu có gửi lên
        if (data.Name) product.Name = data.Name;
        if (data.Category) product.Category = data.Category;
        if (data.Price !== undefined) product.Price = data.Price;
        if (data.Image !== undefined) product.Image = data.Image;
        if (data.Stock !== undefined) product.Stock = data.Stock;
        // Lưu bản ghi đã được đè lại
        return await this.productRepository.save(product);
    }

    //==========SERVICE TO DELETE PRODUCT==========
    async deleteProduct(id) {
        // Tìm sản phẩm trước khi xoá
        const product = await this.productRepository.findOne({ where: { ProductId: id } });
        
        if (!product) {
            throw new Error('Product not found');
        }
        
        // Tiến hành remove
        await this.productRepository.remove(product);
        return { message: 'Product deleted successfully' };
    }

}

module.exports = new ProductService();