const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const companySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      trim: true,
      uppercase: true,
      minlength: 2,
      required: true,
      unique: true,
    },
    slug: { type: [String], required: true },
    description: { type: String, trim: true, lowercase: true, required: true },
    industry: { type: String, trim: true, required: true, uppercase: true },
    website: { type: String, trim: true, required: true, unique: true },
    email: {
      type: String,
      emial: true,
      unique: true,
      required: true,
      lowercase: true,
    },
    phone: { type: String, unique: true, required: true, trim: true },
    location: {
      type: {
        country: String,
        city: String,
        address: String,
      },
      required: true,
    },
    logo: {
      type: {
        url: String,
        public_id: String,
      },
      required: true,
    },
    companySize: { type: String, trim: true, lowercase: true, required: true },
    verificationStatus: {
      type: String,
      // <<<<<<< HEAD
      //       enum: ['draft', 'pending', 'verified', 'rejected'],
      // =======
      enum: ['pending', 'verified', 'rejected'],
      // >>>>>>> origin/main
      default: 'pending',
    },
    isActive: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// companySchema.pre("save", function)

// generate a token
companySchema.methods.genAuthToken = function () {
  const token = jwt.sign({ id: this._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: '1d',
  });

  return token;
};

const Company = mongoose.model('Company', companySchema);

module.exports = { Company };
