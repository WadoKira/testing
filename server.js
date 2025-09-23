const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const bodyParser = require('body-parser');

// Import the issue route
const IssueRoute = require('./routes/issue');

// Connect to MongoDB
mongoose.connect('mongodb+srv://admin:admin@cluster0.ksjz8ih.mongodb.net', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});
const db = mongoose.connection;

// Error handling for DB connection
db.on('error', (err) => {
    console.log(err);
});

// Connection established message
db.once('open', () => {
    console.log('Database Connection Established');
});

const app = express();

// Use morgan for logging HTTP requests
app.use(morgan('dev'));

// Add CORS middleware FIRST
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Body-parser middleware for parsing request bodies
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Port for the server
const PORT = 3013;

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`);
});

// Use the Issue API routes
app.use('/api/issue', IssueRoute);
