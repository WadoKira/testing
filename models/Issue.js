const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxLength: 200
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxLength: 2000
  },
  category: {
    type: String,
    required: true,
    enum: ['pothole', 'streetlight', 'garbage', 'waterSupply', 'drainage', 'roadDamage', 'publicToilet', 'parkMaintenance', 'other']
  },
  status: {
    type: String,
    default: 'submitted',
    enum: ['submitted', 'acknowledged', 'inProgress', 'resolved', 'rejected']
  },
  priority: {
    type: String,
    default: 'medium',
    enum: ['low', 'medium', 'high', 'critical']
  },
  latitude: {
    type: Number,
    required: true,
    min: -90,
    max: 90
  },
  longitude: {
    type: Number,
    required: true,
    min: -180,
    max: 180
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  imageBinary: {
    type: String,
    default: null
  },
  imageFileName: {
    type: String,
    trim: true
  },
  imageType: {
    type: String,
    trim: true
  },
  audioText: {
    type: String,
    trim: true,
    maxLength: 1000
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  upvotes: {
    type: Number,
    default: 0,
    min: 0
  },
  comments: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    text: {
      type: String,
      required: true,
      maxLength: 500
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

issueSchema.index({ latitude: 1, longitude: 1 });
issueSchema.index({ status: 1 });
issueSchema.index({ category: 1 });

module.exports = mongoose.model('Issue', issueSchema);