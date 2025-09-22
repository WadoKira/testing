const express = require('express');
const router = express.Router();

const IssueController = require('../controllers/IssueController');

// Fetch all issues
router.get('/', IssueController.index);

// Fetch a specific issue by ID
router.post('/show', IssueController.show);

// Add a new issue
router.post('/store', IssueController.store);

// Update an existing issue
router.post('/update', IssueController.update);

// Delete an issue
router.post('/destroy', IssueController.destroy);

module.exports = router;