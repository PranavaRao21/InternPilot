const express = require('express');
const router = express.Router();
const { OpenAI } = require('openai');
const authMiddleware = require('../middleware/auth');
const Job = require('../models/Job');
const User = require('../models/User');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key'
});

// POST /api/v1/ai/jobs/match
router.post('/jobs/match', authMiddleware, async (req, res) => {
  try {
    const { job_id } = req.body;
    const job = await Job.findById(job_id);
    const user = await User.findById(req.user.id);

    if (!job || !user) return res.status(404).json({ message: 'Not found' });

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'dummy_key') {
      return res.json({
        match_score: 85,
        missing_skills: ['AWS', 'GraphQL']
      });
    }

    const prompt = `Analyze this job description against these user skills.
Job Description: ${job.description}
User Skills: ${user.skills.join(', ')}
Return ONLY a valid JSON object with {"match_score": number (0-100), "missing_skills": [string]}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    res.json(JSON.parse(response.choices[0].message.content));
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// POST /api/v1/ai/generate-resume
router.post('/generate-resume', authMiddleware, async (req, res) => {
  try {
    const { job_id } = req.body;
    const job = await Job.findById(job_id);
    const user = await User.findById(req.user.id);

    if (!job || !user) return res.status(404).json({ message: 'Not found' });

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'dummy_key') {
      return res.json({
        resume_text: "John Doe\n\nSoftware Engineer\nMatches specific requirements of " + job.title,
        cover_letter: "Dear Hiring Manager at " + job.company + "..."
      });
    }

    const prompt = `Generate a targeted resume abstract and a cover letter for this user applying to this job.
User Name: ${user.name}
User Skills: ${user.skills.join(', ')}
Job Title: ${job.title}
Job Description: ${job.description}

Return ONLY a valid JSON object with {"resume_text": "string", "cover_letter": "string"}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    res.json(JSON.parse(response.choices[0].message.content));
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
