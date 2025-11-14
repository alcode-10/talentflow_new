import express from 'express';
const router = express.Router();
import Candidate from '../models/candidate.js';

// seed candidates (dev only)
router.post('/seed', async (req, res) => {
  try {
    const list = req.body.list || [];
    await Candidate.insertMany(list);
    res.json({ success: true, inserted: list.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload single candidate (simulate resume parser + scoring)
router.post('/upload', async (req, res) => {
  try {
    const { jobId, name, email, skills = [], experience = 0, source = 'Unknown', requiredSkills = [] } = req.body;
    const matched = skills.filter(s => requiredSkills.includes(s)).length;
    // score: 60% skill match, 40% experience (normalized over 5 years)
    const skillScore = requiredSkills.length ? (matched / requiredSkills.length) * 100 : 0;
    const expScore = Math.min(experience / 5, 1) * 100;
    const score = Math.round(skillScore * 0.6 + expScore * 0.4);

    const fake = skills.length < 2 || score < 30;

    const candidate = new Candidate({ jobId, name, email, skills, experience, source, score, fake });
    await candidate.save();
    res.json({ success: true, candidate });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// update status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const candidate = await Candidate.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json({ success: true, candidate });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
