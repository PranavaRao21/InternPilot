require('dotenv').config();
const mongoose = require('mongoose');
const Job = require('./models/Job');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/internpilot_test';

const seedJobs = [
  {
    title: "Software Engineering Intern",
    company: "Google",
    location: "Mountain View, CA",
    description: "Join our core infrastructure team to build scalable backends using Go and C++. You will work on massive distributed systems serving billions of users.\n\nRequirements:\n- CS Degree in progress\n- knowledge of data structures\n- experience with Go/C++/Java.",
    apply_link: "https://careers.google.com"
  },
  {
    title: "Frontend Developer Intern",
    company: "Vercel",
    location: "Remote",
    description: "Help us build the best developer experience on the web. You will work extensively with Next.js, React, and TypeScript.\n\nRequirements:\n- Strong JavaScript fundamentals\n- experience building fluid UIs\n- open source contributions are a plus.",
    apply_link: "https://vercel.com/careers"
  },
  {
    title: "Product Design Intern",
    company: "Figma",
    location: "San Francisco, CA",
    description: "Design tools for designers. You'll work closely with engineering and product to craft beautiful, intuitive interfaces.\n\nRequirements:\n- Portfolio demonstrating strong UX/UI skills\n- prototyping experience\n- systems thinking.",
    apply_link: "https://figma.com/careers"
  },
  {
    title: "Data Science Intern",
    company: "OpenAI",
    location: "San Francisco, CA",
    description: "Work on evaluating and improving our large language models. You will help design experiments, build evals, and analyze data pipelines.\n\nRequirements:\n- Python\n- PyTorch\n- statistics background.",
    apply_link: "https://openai.com/careers"
  },
  {
    title: "Backend Engineer Intern",
    company: "Stripe",
    location: "Seattle, WA",
    description: "Build robust and secure payment APIs. You will work on money movement infrastructure handled by Ruby and typed systems.\n\nRequirements:\n- Backend programming experience\n- interest in scalable architecture.",
    apply_link: "https://stripe.com/jobs"
  }
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB. Clearing jobs...');
    await Job.deleteMany({});
    console.log('Inserting sample jobs...');
    await Job.insertMany(seedJobs);
    console.log('Seeding complete!');
    process.exit(0);
  })
  .catch(err => {
    console.error('Seed error:', err);
    process.exit(1);
  });
