// In-memory storage
let products = [
    {
        id: 1,
        name: "Rudra Solanki",
        price: 0
    }
];

// GET ALL PRODUCTS
exports.getAllProducts = (req, res, next) => {
    try {
        res.json(products);
    } catch (error) {
        next(error);
    }
};

// CREATE PRODUCT
exports.createProduct = (req, res, next) => {
    try {
        const { name, price } = req.body;

        if (!name || price === undefined) {
            const err = new Error("Name and price are required");
            err.status = 400;
            throw err;
        }

        const newProduct = {
            id: Date.now(),
            name,
            price
        };

        products.push(newProduct);
        res.status(201).json(newProduct);

    } catch (error) {
        next(error);
    }
};

// GET PRODUCT BY ID
exports.getProductById = (req, res, next) => {
    try {
        const product = products.find(p => p.id == req.params.id);

        if (!product) {
            const err = new Error("Product not found");
            err.status = 404;
            throw err;
        }

        res.json(product);

    } catch (error) {
        next(error);
    }
};

// UPDATE PRODUCT
exports.updateProduct = (req, res, next) => {
    try {
        const product = products.find(p => p.id == req.params.id);

        if (!product) {
            const err = new Error("Product not found");
            err.status = 404;
            throw err;
        }

        product.name = req.body.name || product.name;
        product.price = req.body.price ?? product.price;

        res.json(product);

    } catch (error) {
        next(error);
    }
};

// DELETE PRODUCT
exports.deleteProduct = (req, res, next) => {
    try {
        const index = products.findIndex(p => p.id == req.params.id);

        if (index === -1) {
            const err = new Error("Product not found");
            err.status = 404;
            throw err;
        }

        products.splice(index, 1);
        res.json({ message: "Product deleted" });

    } catch (error) {
        next(error);
    }
};
