const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const authMiddleware = require('../middleware/auth');

// POST /applications
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { job_id } = req.body;
    const existing = await Application.findOne({ user_id: req.user.id, job_id });
    if (existing) return res.status(400).json({ message: 'Already applied' });
    
    const newApp = new Application({
      user_id: req.user.id,
      job_id
    });
    const application = await newApp.save();
    res.status(201).json(application);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// GET /applications
router.get('/', authMiddleware, async (req, res) => {
  try {
    const applications = await Application.find({ user_id: req.user.id })
      .populate('job_id')
      .sort({ applied_date: -1 });
    res.json(applications);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// PUT /applications/:id/status
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    let application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found' });
    if (application.user_id.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    application.status = status;
    await application.save();
    res.json(application);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
