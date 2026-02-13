let orders = [];

exports.getAllOrders = (req, res, next) => {
    try {
        res.json(orders);
    } catch (error) {
        next(error);
    }
};

exports.createOrder = (req, res, next) => {
    try {
        const { userId, items } = req.body;

        if (!userId || !items) {
            const err = new Error("User ID and items required");
            err.status = 400;
            throw err;
        }

        const newOrder = {
            id: Date.now(),
            userId,
            items,
            date: new Date()
        };

        orders.push(newOrder);
        res.status(201).json(newOrder);

    } catch (error) {
        next(error);
    }
};
