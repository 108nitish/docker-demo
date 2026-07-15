const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/docker-demo';
mongoose.connect(mongoURI)
  .then(() => {
    console.log("Connected to MongoDB");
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
