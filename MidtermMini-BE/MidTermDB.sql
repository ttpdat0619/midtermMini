-- 1. Tạo Database
CREATE DATABASE IF NOT EXISTS MidtermDB;
USE MidtermDB;

-- 2. Tạo bảng Products
CREATE TABLE IF NOT EXISTS products (
    ProductId INT PRIMARY KEY, -- Using UUIDv7
    Name VARCHAR(255),
    Category VARCHAR(100),
    Price DECIMAL(10, 2) NOT NULL CHECK (price > 0), -- Ràng buộc price > 0 [cite: 76]
    Image TEXT,
    Stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0) -- Ràng buộc stock >= 0 [cite: 77]
);

-- 3. Thêm dữ liệu mẫu (Dựa trên data cho sẵn )
INSERT INTO products (ProductId, Name, Category, Price, Image, Stock) VALUES
('019d1886-f86d-7503-a3a0-f766ee2cd5f0', 'Laptop Dell XPS 13', 'Laptop', 2500.00, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300', 5),
('019d1888-6822-7f1f-8ca0-499905762faf','iPhone 14', 'Phone', 1200.00, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300', 10),
('019d1888-bf1f-7754-abd3-8b92c0f342bc','Samsung Galaxy S23', 'Phone', 1100.00, 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300', 8),
('019d1888-f6ef-78ba-9658-b299f50c2372','MacBook Pro', 'Laptop', 3000.00, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300', 3);