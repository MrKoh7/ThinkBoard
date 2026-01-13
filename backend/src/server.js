import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import { rateLimiter } from './middleware/rateLimiter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

//middleware
app.use(
  cors({
    origin: 'http://localhost:5173'
  })
);
app.use(express.json()); //parse JSON bodies: get access to req.body
app.use(rateLimiter);
// simple custom middleware
// app.use((req, res, next) => {
//   console.log(`${req.method} & ${req.url}`);
//   next();
// });

app.use('/api/notes', notesRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log('Server started on port :', PORT);
  });
});
