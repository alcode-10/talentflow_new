import mongoose from 'mongoose';

const CandidateSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  name: String,
  email: String,
  skills: [String],
  experience: Number,
  source: String,
  score: Number,
  fake: { type: Boolean, default: false },
  status: { type: String, default: 'Applied' }
});

export default mongoose.model('Candidate', CandidateSchema);
