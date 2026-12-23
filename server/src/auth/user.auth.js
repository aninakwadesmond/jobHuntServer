const jwt = require('jsonwebtoken');
const { ApiError } = require('../utils/error.object');

async function validateAuthorizeUsers(req, res, next) {
  // if user has token
  try {
    const token = req.cookies?.jwt || req.headers?.authorization;

    if (!token)
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access !. Please login !',
      });

    const decode = jwt.decode(token, process.env.JWT_SECRET_KEY);

    if (!decode)
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access !. Please login !',
      });

    console.log('decode', decode);
    req.user = decode;

    next();
  } catch (error) {
    return res.status(400).json({ success: false, message: error?.message });
  }
}

async function isAdmin(req, res, next) {
  try {
    const { role } = req.user;

    // console.log('req.user', req.user);

    if (role !== 'admin')
      return res
        .status(403)
        .json({ success: false, message: 'Unauthorized. Access denied !' });

    next();
  } catch (error) {
    return res.status(400).json({ success: false, message: error?.message });
  }
}

async function isEmployer(req, res, next) {
  const { role } = req.user;

<<<<<<< HEAD
  console.log('isEmployer check', req.user);
=======
  console.log(req.user);
>>>>>>> origin/main
  if (role === 'employer') {
    return next();
  }

  throw new ApiError('Unauthorized !. Access denied ! ', 403);
}

module.exports = { validateAuthorizeUsers, isAdmin, isEmployer };
