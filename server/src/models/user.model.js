const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const passwordCOmplexity = require('joi-password-complexity');

const complexityOptions = {
  min: 3,
  max: 255,
  lowerCase: 1,
  upperCase: 1,
  numeric: 1,
  symbol: 1,
  requirementCount: 2,
};

const avatar = mongoose.Schema({
  url: { type: String, required: true },
  public_id: { type: String, required: true },
});

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 50,
      required: true,
    },
    lastName: {
      type: String,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 50,
      required: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      minlength: 5,
      maxlength: 255,
      required: true,
      unique: true,
    },
    ghanaCard: { type: String, required: true, unique: true },
    password: { type: String, trim: true, required: true },
    role: {
      type: String,
      enum: ['applicant', 'employer', 'admin'],
      default: 'applicant',
    },

    isActive: { type: Boolean, default: true },
    avatar: { type: avatar, required: true },
  },
  { timestamps: true },
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);

  // next();
});

userSchema.pre('save', async function (next) {
  if (!this.isDirectModified('ghanaCard')) return;

  const salt = await bcrypt.genSalt(12);
  this.ghanaCard = await bcrypt.hash(this.ghanaCard, salt);
});

userSchema.methods.genAuthToken = function () {
  return jwt.sign(
    { id: this._id, role: this.role },
    process.env.JWT_SECRET_KEY,
    { expiresIn: '1d' },
  );
};

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = { User };
