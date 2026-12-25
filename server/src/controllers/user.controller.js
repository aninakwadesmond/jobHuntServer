const {
  registerUserService,
  loginUserService,
  logoutUserService,
  getAllUserService,
  getUserService,
  updateUserService,
  resetPasswordService,
  deleteUserService,
  userAnalyticService,
} = require('../services/user.service');

async function registerUser(req, res) {
  registerUserService(req, res);
}

async function loginUser(req, res) {
  loginUserService(req, res);
}

async function logoutUser(req, res) {
  logoutUserService(req, res);
}

async function getAllUsers(req, res) {
  getAllUserService(req, res);
}

async function getUser(req, res) {
  getUserService(req, res);
}

async function updateUser(req, res) {
  updateUserService(req, res);
}

async function resetPassword(req, res) {
  resetPasswordService(req, res);
}

async function deleteUser(req, res) {
  await deleteUserService(req, res);
}

async function userAnalytics(req, res) {
  await userAnalyticService(req, res);
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getAllUsers,
  getUser,
  updateUser,
  resetPassword,
  deleteUser,
  userAnalytics,
};
