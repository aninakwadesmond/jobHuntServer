const { Application } = require('../models/application.model');
const { Company } = require('../models/company.model');
const { User } = require('../models/user.model');
const { ErrorResponse, ApiError } = require('../utils/error.object');
const {
  validateUser,
  validateUserLogin,
} = require('../validators/user.validator');
const _ = require('lodash');
const mongoose = require('mongoose');

async function registerUserService(req, res) {
  // validate user request body
  const { error } = validateUser(req.body);
  if (error) {
    const errorMessages = error.details.map((detail) => {
      return { field: detail.path[0], messages: detail.message };
    });

    return res.status(400).json({ success: false, message: errorMessages });
  }

  // check whether user exsit

  const { email, ghanaCard } = req.body;
  const filter = {};

  console.log(req.body);

  try {
    const userExist = await User.findOne({ $or: [{ email }, { ghanaCard }] });

    if (userExist)
      return res
        .status(400)
        .json({ success: false, message: 'User already exist !' });

    // create new user

    const user = await User.create(
      _.pick(req.body, [
        'firstName',
        'lastName',
        'email',
        'ghanaCard',
        'password',
        'role',
        'avatar',
      ]),
    );

    // generate and save cookies in the header
    const token = user.genAuthToken();
    const isProduction = process.env.NODE_ENV === 'production';
    const cookiesOptions = {
      httpOnly: true,
      sameSite: isProduction ? 'none' : 'lax',
      secure: isProduction,
      maxAge: 1 * 60 * 60 * 1000,
      path: '/',
    };

    res.cookie('jwt', token, cookiesOptions);

    // return saved user

    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    return res.status(400).json({ success: false, message: error?.message });
  }
}

async function loginUserService(req, res) {
  // validate User login
  const { error } = validateUserLogin(req.body);

  if (error)
    return res.status(400).json(
      error.details.map((detail) => ({
        field: detail.path[0],
        message: detail.message,
      })),
    );
  // query for user

  const { email, ghanaCard } = req.body;
  try {
    const userExist = await User.findOne({ $or: [{ email }, { ghanaCard }] });

    if (!userExist)
      return res.status(404).json({
        success: false,
        message:
          'User does not exsit ! . Incorrect email , ghanacard, or password',
      });

    // login if found
    const token = userExist.genAuthToken();
    const isProd = process.env.NODE_ENV === 'production';

    const cookiesOption = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? 'none' : 'lax',
      maxAge: 1 * 60 * 60 * 1000,
      path: '/',
    };

    // set cookies

    res.cookie('jwt', token, cookiesOption);

    return res
      .status(200)
      .json({ success: true, message: 'Succesfully logged in !' });
  } catch (error) {
    return res.status(400).json({ success: false, message: error?.message });
  }
}

async function logoutUserService(req, res) {
  const isProd = process.env.NODE_ENV === 'production';
  const cookiesOption = {
    httpOnly: true,
    sameSite: isProd ? 'none' : 'lax',
    secure: isProd,
    maxAge: 0,
    path: '/',
  };

  try {
    res.clearCookie('jwt', cookiesOption);
    return res.status(200).json({ success: true, mesage: 'Succefully logout' });
  } catch (error) {
    return res.status(400).jwt({ success: false, message: error?.message });
  }
  // cleartoken
}

async function getAllUserService(req, res) {
  // find all user

  const reqQuery = req.query;

  const page = reqQuery.page * 1 || 1;
  const limit = reqQuery.limit * 1 ?? 10;
  const result = await User.countDocuments();

  let skip = (page - 1) * limit;

  if (skip >= result) {
    skip = 0;
  }

  // sort : name , page, price sort("name product")
  const sort = reqQuery?.sort?.split(',').join(' ') ?? 'createdAt';

  // sort : name , page, price sort("name product")
  const select = reqQuery?.select?.split(',').join(' ') ?? '-password';

  try {
    // paginate user list
    const users = await User.find({})
      .skip(skip)
      .limit(limit)
      .sort(sort)
      .lean()
      .select(select);

    // return users
    return res.status(200).json({ success: true, result, data: users });
  } catch (error) {
    return res.status(400).json({ success: false, message: error?.message });
  }
}

async function getUserService(req, res) {
  // validate id

  if (!mongoose.isObjectIdOrHexString(req.params?.id))
    return res
      .status(400)
      .json({ success: false, message: 'Invalid resource ID' });

  // find and return user

  const { id } = req.params;

  try {
    const user = await User.findById(id).select('-password').lean();
    if (!user)
      return res
        .status(400)
        .json({ status: false, message: 'User not Found !' });

    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    return res.status(400).json({ success: false, message: error?.message });
  }
}

async function updateUserService(req, res) {
  // find and update the user data

  if (!mongoose.isObjectIdOrHexString(req.params?.id))
    return res
      .status(400)
      .json({ success: false, message: 'Invalid resource ID' });

  const { id } = req.params;
  try {
    // if your req.body contains password remove modify the object

    const reqBodyWithoutPassword = {};

    Object.keys(req.body).forEach((key) => {
      if (key !== 'password') {
        reqBodyWithoutPassword[key] = req.body[key];
      }
    });

    console.log('modifiedreqBody', reqBodyWithoutPassword);

    const updatedUser = await User.findByIdAndUpdate(
      id,
      reqBodyWithoutPassword,
      {
        runValidators: true,
        returnDocument: 'after',
      },
    );

    return res.status(200).json({ success: true, data: updatedUser });
  } catch (error) {
    return res.status(400).json({ success: false, messag: error?.message });
  }
}

async function resetPasswordService(req, res) {
  //find user

  const { id } = req.user;
  console.log('id', id);
  if (!req.body?.password)
    return res
      .status(400)
      .json({ sucess: false, message: 'User password field is required' });

  try {
    const user = await User.findById(id);

    if (!user)
      return res
        .status(400)
        .json({ success: false, message: 'User not Found! ' });

    user.password = req.body.password;

    const updatedUserWithPasswordReset = await user.save();

    return res
      .status(400)
      .json({ success: 200, data: updatedUserWithPasswordReset });
  } catch (error) {
    return res.status(400).json({ success: false, message: error?.message });
  }

  // upadate and save password
}

async function deleteUserService(req, res) {
  console.log('delete service hit');
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    throw new ApiError('Invalid resource ID', 400);
  }
  // if user exist

  const { id } = req.params;

  console.log('id', id);
  const deletedUser = await User.findByIdAndDelete(id);

  console.log('deletedUser', deleteUserService);

  if (!deletedUser) {
    throw new ApiError('User not found !', 400);
  }

  return res.status(200).json({
    success: true,
    data: deleteUserService,
    message: 'successfully deleted',
  });
  // delete user
}

async function userAnalyticService(req, res) {
  // get analysis of the user model

  // await User.aggregate([]);

  const startDate = new Date('2026-12-23').setHours(0, 0, 0, 0);
  const endDate = new Date(2026, 11, 23).setHours(23, 59, 59, 999);

  const [
    totalUsers,
    applicants,
    companies,
    activeUsers,
    newRegistration,
    suspendedUsers,
  ] = await Promise.all([
    User.countDocuments(),
    Application.countDocuments(),
    Company.countDocuments(),
    User.countDocuments({ isActive: true }),
    Application.countDocuments({
      createdAt: { $gte: startDate, $lte: endDate },
    }),

    User.countDocuments({ isActive: false }),
  ]);

  const trendStartDate = new Date(2026, 11, 22).setHours(0, 0, 0, 0);

  const trendEndDate = new Date(2026, 11, 24).setHours(23, 59, 59, 999);

  const registrationTrend = await Application.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new Date(trendStartDate),
          $lte: new Date(trendEndDate),
        },
      },
    },

    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        date: '$_id',
        count: 1,
        _id: 0,
      },
    },
  ]);

  const applicationCheck = await Application.countDocuments({
    createdAt: { $gte: trendStartDate, $lte: trendEndDate },
  });

  console.log('instance', trendEndDate instanceof Date);
  console.log('instance', trendStartDate instanceof Date);

  const data = {
    totalUsers,
    applicants,
    companies,
    activeUsers,
    newRegistration,
    suspendedUsers,
    registrationTrend,

    date: { startDate, endDate },
    trendDate: { trendStartDate, trendEndDate },
  };

  return res.status(200).json({ success: true, data });
}

module.exports = {
  registerUserService,
  loginUserService,
  logoutUserService,
  getAllUserService,
  getUserService,
  updateUserService,
  resetPasswordService,
  deleteUserService,
  userAnalyticService,
};
