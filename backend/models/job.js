import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  skills: [String],
  salary: String,
  platforms: [String],
  applicantsCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Job', JobSchema);
