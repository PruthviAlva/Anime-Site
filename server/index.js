import express from 'express';

import authRoutes from './routes/auth.routes.js';
import animeRoutes from './routes/anime.routes.js';

const app = express();
const PORT = 8089;

// Middleware to parse JSON bodies
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use('/api/anime', animeRoutes);


app.listen(PORT, () => console.log("server running on http://localhost:",PORT) );