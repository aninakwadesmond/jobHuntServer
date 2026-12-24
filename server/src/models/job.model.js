const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    employer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    // <<<<<<< HEAD
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    // =======
    // >>>>>>> origin/main
    title: {
      type: String,
      trim: true,
      minlength: 3,
      maxlength: 50,
      uppercase: true,
      required: true,
    },
    slug: { type: [String], required: true },
    description: { type: String, required: true, minlength: 10 },
    responsibilities: { type: [String], required: true },
    requirement: { type: [String], required: true, minlength: 3, trim: true },
    qualification: { type: [String], required: true, trim: true },
    category: { type: String, trim: true, minlength: 2, required: true },
    employmentType: {
      type: String,
      trim: true,
      enum: ['full-time', 'part-time', 'contract', 'internship'],
    },

    experienceLevel: {
      type: String,
      trim: true,
      enum: ['entry', 'mid', 'senior'],
      required: true,
    },

    location: {
      type: {
        country: {
          type: String,
          required: true,
          trim: true,
          minlength: 3,
          lowercase: true,
        },
        city: {
          type: String,
          required: true,
          trim: true,
          minlength: 3,
          lowercase: true,
        },
        address: {
          type: String,
          required: true,
          trim: true,
          minlength: 3,
          lowercase: true,
        },
        remote: { type: Boolean, default: false },
      },
    },
    salary: {
      type: {
        min: { type: Number, required: true },
        max: { type: Number, required: true },
        currency: { type: String, trim: true, uppercase: true, default: 'GHS' },
        negotiable: { type: Boolean, default: false },
      },
    },
    skills: { type: [String], trim: true, required: true },
    applicationDeadline: { type: String, trim: true },
    status: {
      type: String,
      enum: ['draft', 'pending', 'published', 'rejected', 'closed', 'expired'],
      default: 'draft',
    },

    moderation: {
      type: {
        reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        reviewedAt: { type: Date },
        rejectionReason: {
          type: String,
          trim: true,
          lowercase: true,
          minlength: 3,
        },
      },
    },
    views: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const Job = mongoose.model('Job', jobSchema);

module.exports = { Job };
