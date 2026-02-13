const express = require('express');
const app = express();

// JSON Middleware
app.use(express.json());

// Import Routes
const productsRoutes = require('./routes/products');
const usersRoutes = require('./routes/users');
const cartRoutes = require('./routes/cart');
const ordersRoutes = require('./routes/orders');

// Mount Routes
app.use('/products', productsRoutes);
app.use('/users', usersRoutes);
app.use('/cart', cartRoutes);
app.use('/orders', ordersRoutes);

// Global Error Handler
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
