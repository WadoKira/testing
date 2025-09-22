const Issue = require('../models/Issue');

// Fetch all issues
const index = (req, res, next) => {
    Issue.find()
        .then(response => {
            res.json({
                response
            });
        })
        .catch(error => {
            res.json({
                message: 'An Error Occurred!'
            });
        });
};

// Show specific issue by ID
const show = (req, res, next) => {
    let issueID = req.body.issueID;
    Issue.findById(issueID)
        .then(response => {
            res.json({
                response
            });
        })
        .catch(error => {
            res.json({
                message: 'An Error Occurred!'
            });
        });
};

// Create a new issue
const store = (req, res, next) => {
    let issue = new Issue({
        title: req.body.title,
        description: req.body.description,
        category: req.body.category,
        status: req.body.status,
        priority: req.body.priority,
        latitude: req.body.latitude,
        longitude: req.body.longitude,
        address: req.body.address,
        imageBinary: req.body.imageBinary,
        imageFileName: req.body.imageFileName,
        imageType: req.body.imageType,
        audioText: req.body.audioText,
        reportedBy: req.body.reportedBy
    });

    issue.save()
        .then(response => {
            res.json({
                message: 'Issue Created Successfully'
            });
        })
        .catch(error => {
            console.log('Error:', error);
            res.json({
                message: 'Error occurred while creating the issue',
                error: error.message
            });
        });
};

// Update issue
const update = (req, res, next) => {
    let issueID = req.body.issueID;

    let updatedData = {
        title: req.body.title,
        description: req.body.description,
        category: req.body.category,
        status: req.body.status,
        priority: req.body.priority,
        latitude: req.body.latitude,
        longitude: req.body.longitude,
        address: req.body.address,
        images: req.body.images,
        audioNote: req.body.audioNote,
        audioText: req.body.audioText,
        reportedBy: req.body.reportedBy,
        upvotes: req.body.upvotes,
        comments: req.body.comments
    };

    Issue.findByIdAndUpdate(issueID, { $set: updatedData })
        .then(() => {
            res.json({
                message: 'Issue Updated Successfully'
            });
        })
        .catch(error => {
            res.json({
                message: 'Error occurred while updating the issue'
            });
        });
};

// Delete issue
const destroy = (req, res, next) => {
    let issueID = req.body.issueID;
    Issue.findByIdAndRemove(issueID)
        .then(() => {
            res.json({
                message: 'Issue Deleted Successfully'
            });
        })
        .catch(error => {
            res.json({
                message: 'Error occurred while deleting the issue'
            });
        });
};

module.exports = {
    index, show, store, update, destroy
};