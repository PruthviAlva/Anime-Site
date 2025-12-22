import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
    //?. (Optional Chaining)
    // Prevents a runtime error
    // If authorization is undefined, JavaScript stops and returns undefined
    // Without this, our server would crash
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: 'Not authorized!' });
    }

    try {
        const decoded = jwt.verify(token, "SECRET_KEY");
        req.userId = decoded.id;
        next();
    } catch (err) {
        return res.status(403).json({ message: 'Invalid token!' });
    }
}
