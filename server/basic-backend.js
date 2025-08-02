// Basic Express.js backend for reporting issues
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Simple in-memory storage for issues
const issues = [];

// Report an issue
app.post('/api/report-issue', (req, res) => {
  const { title, description, location } = req.body;
  if (!title || !description || !location) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  issues.push({ title, description, location });
  res.json({ message: 'Issue reported successfully' });
});

// Instructions for connecting frontend:
// POST to http://localhost:3001/api/report-issue with JSON body: { title, description, location }
// GET from http://localhost:3001/api/issues to fetch all reported issues

// Get all issues
app.get('/api/issues', (req, res) => {
  res.json(issues);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
