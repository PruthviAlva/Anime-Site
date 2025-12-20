import express from 'express';

const router = express.Router();

router.post('/register', (req, res) => {
    console.log('Register request received with data:', req.body);
});

router.post('/login', (req, res) => {
    console.log('Login request received with data:', req.body);
});

export default router;