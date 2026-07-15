const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Connect to local MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/docker-demo')
  .then(() => {
    console.log("Connected to local MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// API endpoint that returns "hi"
app.get('/api/hi', (req, res) => {
  res.send('hi');
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
