const bcrypt = require("bcryptjs");
const userService = require("../services/userService");

const register = async (req, res) => {
    try {

        const { name, email, password, role } = req.body;

        const existingUser =
            await userService.findUserByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user =
            await userService.createUser(
                name,
                email,
                hashedPassword,
                role
            );

        res.status(201).json({
            message: "User registered",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    register
};