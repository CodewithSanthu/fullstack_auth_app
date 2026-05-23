const express = require('express');
require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 3000;

// Export app for Vercel serverless deployment
module.exports = app;