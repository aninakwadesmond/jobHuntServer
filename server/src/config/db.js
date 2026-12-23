const mongoose = require('mongoose');

const connectMongoose = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = { connectMongoose };
