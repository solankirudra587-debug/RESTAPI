let users = [];

exports.getAllUsers = (req, res, next) => {
    try {
        res.json(users);
    } catch (error) {
        next(error);
    }
};

exports.createUser = (req, res, next) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            const err = new Error("Name and email required");
            err.status = 400;
            throw err;
        }

        const newUser = {
            id: Date.now(),
            name,
            email
        };

        users.push(newUser);
        res.status(201).json(newUser);

    } catch (error) {
        next(error);
    }
};

exports.getUserById = (req, res, next) => {
    try {
        const user = users.find(u => u.id == req.params.id);

        if (!user) {
            const err = new Error("User not found");
            err.status = 404;
            throw err;
        }

        res.json(user);

    } catch (error) {
        next(error);
    }
};

exports.deleteUser = (req, res, next) => {
    try {
        const index = users.findIndex(u => u.id == req.params.id);

        if (index === -1) {
            const err = new Error("User not found");
            err.status = 404;
            throw err;
        }

        users.splice(index, 1);
        res.json({ message: "User deleted" });

    } catch (error) {
        next(error);
    }
};
