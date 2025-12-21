//bcrypt is a password-hashing library used in the backend to secure user passwords 
//before storing them in a database.
import bcrypt from 'bcryptjs'; //Instead of 'bcrypt', we can use 'argon2'.
//JWT (JSON Web Token) is a compact, secure token used to identify 
//and authenticate users between frontend and backend.
import jwt from 'jsonwebtoken'; // header + payload + secretKey
import User from '../models/User.model.js';

const registerUser = async (req, res) => {
    try {
        //object destructuring
        const { nmae, email, password } = req.body;

        //Basic validation
        if (!nmae || !email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields.' });
        }

        //Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'User already exists. Please login.' });
        }

        // 3️⃣ Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        // 4️⃣ Create user (explicit fields only)
        const userData = await User.create({
            nmae,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

        console.log("Registration DONE!");
    } catch (error) {
        console.error("Registration error:", error.message);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        //Basic validation
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields.' });
        }

        const user = await User.finOne({ email: email });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(401).json({ message: 'Invalid credentials' });

        const token = jwt.sign(
            { id: user._id },
            "SECRET_KEY",
        );

        res.status(200).json({
            message: "Login successful",
            token: token,
        });

        console.log("Login DONE!");
    } catch (error) {
        console.error("Login error:", error.message);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = { registerUser, loginUser };