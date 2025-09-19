// index.js
require('dotenv').config(); // loads .env variables

const express = require('express');
const mongoose = require('mongoose');

const app = express();

// middleware to parse JSON bodies
app.use(express.json());

// get values from .env
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// robust mongoose connection
async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Error connecting to MongoDB:', err.message);
    process.exit(1); // exit process if connection fails
  }
}

// start the server only after DB is connected
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
