let cart = [];

exports.getCart = (req, res, next) => {
    try {
        res.json(cart);
    } catch (error) {
        next(error);
    }
};

exports.addToCart = (req, res, next) => {
    try {
        const { productId, quantity } = req.body;

        if (!productId || !quantity) {
            const err = new Error("Product ID and quantity required");
            err.status = 400;
            throw err;
        }

        cart.push({ productId, quantity });
        res.status(201).json(cart);

    } catch (error) {
        next(error);
    }
};

exports.removeFromCart = (req, res, next) => {
    try {
        const { productId } = req.body;

        cart = cart.filter(item => item.productId != productId);
        res.json(cart);

    } catch (error) {
        next(error);
    }
};
