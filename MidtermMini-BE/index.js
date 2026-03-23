require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { AppDataSource } = require('./src/infrastructure/database/data-source');
const productRoutes = require("./src/routes/Product.routes")

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// TODO: Import and use presentation routes here
// const productRoutes = require('./src/presentation/routes/productRoutes');
// app.use('/products', productRoutes);
app.use('/products', productRoutes)

// Database connection and server initialization
AppDataSource.initialize()
  .then(() => {
    console.log('Data Source has been initialized!');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error during Data Source initialization', err);
  });
