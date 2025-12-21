import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes.js';
import animeRoutes from './routes/anime.routes.js';
import mangaRoutes from './routes/manga.routes.js';

const app = express();
const PORT = 8089;

//CORS = Cross-Origin Resource Sharing
//origin means protocol + domain + port
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use('/api/anime', animeRoutes);
app.use("/api/manga", mangaRoutes);


app.listen(PORT, () => console.log("server running on http://localhost:",PORT) );