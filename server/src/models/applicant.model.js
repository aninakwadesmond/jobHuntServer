const { default: mongoose } = require('mongoose');

const applicantSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  headline: { type: String, trim: true, uppercase: true, required: true },
  phone: { type: String, required: true, trim: true, unique: true },
  location: { type: { country: String, city: String }, required: true },
  education: {
    type: [
      {
        institution: String,
        qualification: String,
        fieldOfStudy: String,
        startDate: String,
        endDate: String,
      },
    ],
  },
  experience: {
    type: [
      {
        company: String,
        position: String,
        description: String,
        startDate: String,
        endDate: String,
        currentlyWorking: Boolean,
      },
    ],
  },
  skills: { type: [String] },
  portfolio: { type: String },
  linkedIn: { type: String },
  github: { type: String },
  resume: { type: { url: String, public_id: String } },
});

const Applicant = mongoose.model('Applicant', applicantSchema);

module.exports = { Applicant };
