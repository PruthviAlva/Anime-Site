import express from 'express';
import axios from 'axios';

const router = express.Router();

const JIKAN_BASE_URL = "https://api.jikan.moe/v4/anime";

router.get('/', async (req, res) => {
    try {
        const response = await axios.get(JIKAN_BASE_URL);
        // Axios automatically parses JSON responses
        res.status(200).json(response.data);
    } catch (error) {
        console.error('Error fetching data from Jikan API:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

export default router;