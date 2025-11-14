import express from 'express';
const router = express.Router();
import Job from '../models/job.js';
import Candidate from '../models/candidate.js';


router.post('/', async (req, res) => {
  try {
    const body = req.body;
    const job = new Job(body);
    await job.save();
    res.json({ success: true, job });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get('/:id/candidates', async (req, res) => {
  try {
    const candidates = await Candidate.find({ jobId: req.params.id });
    res.json(candidates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
