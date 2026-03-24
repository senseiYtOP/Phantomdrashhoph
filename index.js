const express = require('express');
const app = express();

app.use(express.json());

// Mock database for Vercel (In a real app, connect to MongoDB here)
let settings = { prefix: "&", welcome: true };

// API route to get settings
app.get('/api/settings', (req, res) => {
  res.status(200).json(settings);
});

// API route to save settings
app.post('/api/settings', (req, res) => {
  settings = { ...settings, ...req.body };
  res.status(200).json({ success: true, message: "Settings updated in memory" });
});

// Main route
app.get('/', (req, res) => {
  res.send("Drashboard API is running. Connect your Frontend to this URL.");
});

module.exports = app;