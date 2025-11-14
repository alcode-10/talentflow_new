// seed.js
import mongoose from 'mongoose';
import Job  from './models/job.js';
import Candidate from './models/candidate.js';
import dotenv from 'dotenv'
dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/talentflow';

async function seed() {
  await mongoose.connect(MONGODB_URI);
  await Job.deleteMany({});
  await Candidate.deleteMany({});

  const job1 = await Job.create({
    title: 'React Developer',
    description: 'Frontend dev with React',
    location: 'Bengaluru',
    skills: ['React','JavaScript','HTML','CSS'],
    salary: '8-12 LPA',
    platforms: ['LinkedIn','Naukri'],
    applicantsCount: 12
  });

  const job2 = await Job.create({
    title: 'Backend Developer (Node.js)',
    description: 'APIs and microservices',
    location: 'Remote',
    skills: ['Node.js','Express','MongoDB'],
    salary: '10-15 LPA',
    platforms: ['Indeed','Foundit'],
    applicantsCount: 8
  });

  const candidates = [
    { jobId: job1._id, name: 'Aditi Sharma', email: 'aditi@example.com', skills: ['React','Node.js'], experience: 3, source: 'LinkedIn', score: 85, fake: false },
    { jobId: job1._id, name: 'Rahul Verma', email: 'rahul@example.com', skills: ['JavaScript'], experience: 1, source: 'Naukri', score: 45, fake: true },
    { jobId: job2._id, name: 'Sneha Patel', email: 'sneha@example.com', skills: ['Node.js','MongoDB'], experience: 4, source: 'Indeed', score: 78, fake: false }
  ];

  await Candidate.insertMany(candidates);
  console.log('Seed complete');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
