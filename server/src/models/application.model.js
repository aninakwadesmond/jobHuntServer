const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },

    resume: {
      type: {
        url: { type: String, required: true, minlength: 3 },
        public_id: { type: String, required: true, minlength: 3 },
      },
    },
    coverLetter: {
      type: {
        url: { type: String, required: true, minlength: 3 },
        public_id: { type: String, required: true, minlength: 3 },
      },
    },
    status: {
      type: String,
      enum: [
        'submitted',
        'reveiwing',
        'shortlisted',
        'interview',
        'offered',
        'rejected',
        'withdrawn',
      ],

      default: 'submitted',
    },
    employerNotes: { type: String, minlength: 3, trim: true },
  },
  { timestamps: true },
);

const Application = mongoose.model('Application', applicationSchema);

module.exports = { Application };
