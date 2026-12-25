const { Router } = require('express');
const {
  registerUser,
  loginUser,
  logoutUser,
  getAllUsers,
  getUser,
  updateUser,
  resetPassword,
  deleteUser,
  userAnalytics,
} = require('../controllers/user.controller');
const { validateAuthorizeUsers, isAdmin } = require('../auth/user.auth');

const userRouter = Router();

userRouter
  .route('/')
  .post(registerUser)
  .get([validateAuthorizeUsers, isAdmin], getAllUsers);

userRouter.route('/login').post(loginUser);

userRouter
  .route('/resetPassword')
  .patch([validateAuthorizeUsers], resetPassword);

userRouter
  .route('/analytics')
  .get([validateAuthorizeUsers, isAdmin], userAnalytics);

userRouter
  .route('/:id')
  .get([validateAuthorizeUsers], getUser)
  .patch([validateAuthorizeUsers], updateUser)
  .delete([validateAuthorizeUsers, isAdmin], deleteUser);

userRouter.route('/logout').post([validateAuthorizeUsers], logoutUser);

module.exports = { userRouter };
