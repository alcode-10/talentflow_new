import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import jobsRoute from './routes/jobs.js';
import candidatesRoutes from './routes/candidate.js';
import dotenv from 'dotenv'
dotenv.config()

const app = express();
app.use(cors());
app.use(bodyParser.json());


app.use('/api/jobs', jobsRoute);
app.use('/api/candidates', candidatesRoutes);

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(" MongoDB connected successfully!");
  } catch (error) {
    console.error(" MongoDB connection failed:", error.message);
  }
};

connect();

app.get('/', (req, res) => res.json({ ok: true, message: 'TalentFlow backend running' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));