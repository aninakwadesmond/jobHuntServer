const { default: mongoose } = require('mongoose');
const { Company } = require('../models/company.model');
const { ApiError } = require('../utils/error.object');
const { validateCompany } = require('../validators/company.validator');
const { cloneDeep } = require('lodash');
const { Application } = require('../models/application.model');
// const mongoose = reuq

async function registerNewCompanyService(req, res) {
  console.log('before validation', req.body || {});
  const { error } = validateCompany(req.body || {});
  console.log('error', error);
  if (error) {
    const errorMessage = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message,
    }));

    return res.status(400).json({ success: false, message: errorMessage });
  }

  const newCompany = await Company.create({ ...req.body, owner: req.user?.id });

  // set cookies jwt

  const token = newCompany.genAuthToken();

  const isProd = process.env.NODE_ENV === 'production';

  const cookieOption = {
    httpOnly: true,
    sameSite: isProd ? 'none' : 'lax',
    secure: isProd,
    maxAge: 24 * 60 * 60 * 1000,
    path: '/',
  };

  console.log('token', token, isProd);

  res.cookie('companyID', token, cookieOption);

  return res.status(200).json({ success: true, data: newCompany });

  // return res.status(200).send('ready to be saved to db');
}

async function getOwnCompanyService(req, res) {
  const { id } = req.user;
  const reqQuery = req.query;

  const page = reqQuery.page * 1 || 1;
  const limit = reqQuery.limit * 1 || 5;

  let skip = (page - 1) * limit;

  const results = await Company.countDocuments();

  if (skip >= results) {
    skip = 0;
  }

  if (!mongoose.isObjectIdOrHexString(id))
    throw new ApiError('invalid resource ID', 400);

  const company = await Company.findOne({ owner: id });

  const token = company.genAuthToken();

  const isProd = process.env.NODE_ENV === 'production';

  const cookiesOption = {
    httpOnly: true,
    sameSite: isProd ? 'none' : 'lax',
    secure: isProd,
    maxAge: 24 * 60 * 60 * 1000,
    path: '/',
  };

  res.cookie('companyID', token, cookiesOption);

  if (company.length === 0)
    return res.status(300).json({
      success: false,
      data: { message: 'No company created.!', company },
    });

  return res.status(200).json({
    success: true,
    data: {
      pagination: {
        results,
        page,
        limit,
        pages: Math.ceil(results / limit),
      },
      company,
    },
  });
}

async function updateOwnCompanyService(req, res) {
  const { id } = req.user;

  console.log('id', id);
  // validate id
  if (!mongoose.isObjectIdOrHexString(id))
    throw new ApiError('invalid resource ID', 400);

  // findandupdate

  const updatedCompany = await Company.findOneAndUpdate(
    { owner: id },
    req.body,
    {
      returnDocument: 'after',
      runValidators: true,
    },
  );

  // return updated responds

  return res.status(200).json({ success: true, data: updatedCompany });
}

async function singleJobService(req, res) {
  // validate mongoose Id

  // console.log('single job service nedpoijn');

  if (!mongoose.isObjectIdOrHexString(req.params?.id))
    throw new ApiError('invalid resource ID', 400);

  const { id } = req.params;

  // find user\

  const company = await Company.findById(id);
  if (!company) throw new ApiError('No user found !', 400);

  // respond with user

  return res.status(200).json({ success: true, data: company });
}

async function applicationServices(req, res) {
  console.log('company', req.company);
  // validate mongooseID
  const { id } = req.company;

  // paginate

  const page = req.query?.page * 1 || 1;
  const limit = req.query?.limit * 1 || 10;

  let skip = (page - 1) * limit;

  const result = await Application.countDocuments();

  if (skip >= result) {
    skip = 1;
  }

  // find the applications

  const companiesApplications = await Application.find({ company: id })
    .sort('createdAt')
    .skip(skip)
    .limit(limit)
    .select('-_id')
    .lean();

  // respond to the request

  return res.status(200).json({
    success: true,
    data: companiesApplications,
    pagination: { page, limit, pageNumbers: Math.ceil(result / limit) },
  });
}

async function singleApplicationService(req, res) {
  const { id } = req.company;

  if (!mongoose.isObjectIdOrHexString(req.params?.id))
    throw new ApiError('invalid resource ID', 400);

  const singleApplicationOfCompany = await Application.findOne({
    $and: [{ company: id }, { applicant: req.params?.id }],
  });

  if (!singleApplicationOfCompany)
    return res.status(200).json({ success: true, data: [] });

  return res
    .status(200)
    .json({ success: true, data: singleApplicationOfCompany });
}

async function applicationStatusUpdateService(req, res) {
  const { id } = req.company;

  const status = [
    'submitted',
    'reviewing',
    'shortlisted',
    'interview',
    'offered',
    'rejected',
    'withdrawn',
  ];

  if (!mongoose.isObjectIdOrHexString(req.params?.id))
    throw new ApiError('invalid resource ID', 400);

  if (!status.includes(req.params?.statusType?.toLowerCase()))
    throw new ApiError('Status type not allowed !', 400);

  // find applications and update the status

  const { id: applicantID, statusType } = req.params;

  const updatedApplication = await Application.findOneAndUpdate(
    {
      $and: [{ company: id }, { applicant: applicantID }],
    },
    { $set: { status: statusType } },
    { returnDocument: 'after' },
  );

  return res.status(200).json({ success: true, data: updatedApplication });
}

async function companyAnalyticService(req, res) {
  // get the company analytics
  const { id } = req.company;
  if (!mongoose.isObjectIdOrHexString(id))
    throw new ApiError('invalid resource ID', 400);

  const page = req.query?.papge * 1 || 1;
  const limit = req.query?.limit * 1 || 10;

  let skip = (page - 1) * limit;

  // get your company analysis

  const companyAppliactions = await Application.aggregate([
    { $match: { company: new mongoose.Types.ObjectId(id) } },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limit },
    {
      $project: {
        applicant: 1,
        company: 1,
        coverletter: 1,
        job: 1,
        _id: 1,
        createdAt: 1,
        updatedAt: 1,
      },
    },
    {
      $lookup: {
        from: 'applicants',
        localField: 'applicant',
        foreignField: 'user',
        as: 'applicant',
      },
    },
    { $unwind: '$applicant' },
    { $group: { _id: '$company', totalCount: { $sum: 1 } } },
    // {
    //   $group: { _id: '$company', totalCount: { $sum: 1 }, },
    // },
  ]);

  return res
    .status(200)
    .json({ success: true, data: companyAppliactions, companyID: id });
}

async function companiesService(req, res) {
  // get all companies

  // paginate
  const page = req.query?.page * 1 || 1;
  const limit = req.query?.limit * 1 || 5;

  const sort = req.params?.sort?.split(',')?.join(' ') || 'createdAt';

  console.log('sort', sort);

  const fields = req.params?.fields?.split(',')?.join(' ');

  let skip = (page - 1) * limit;
  const [totalCompany] = await Promise.all([Company.countDocuments()]);

  if (skip >= totalCompany) {
    skip = 1;
  }

  const companies = await Company.find({}, { _id: 0 })
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .select(fields);

  return res.status(200).json({
    status: 200,
    data: {
      totalCompany,
      page,
      limit,
      pages: Math.ceil(totalCompany / limit),
      companies,
    },
  });
}

async function verifyCompanyStatus(req, res) {
  // verify id and status req.params
  const status = ['pending', 'verified', 'rejected'];

  if (
    !mongoose.isObjectIdOrHexString(req.params?.id) ||
    !mongoose.isObjectIdOrHexString(req.params?.id)
  )
    throw new ApiError('invalid resource ID', 400);

  const { id, status: stat } = req.params;

  if (!status.includes(stat))
    throw new ApiError('Status field not accepeted !', 400);

  const updatedCompany = await Company.findByIdAndUpdate(
    id,
    { $set: { verificationStatus: stat } },
    { returnDocument: 'after', runValidators: true },
  );

  if (!updatedCompany) throw new ApiError('user not found! ', 400);

  return res.status(200).json({ success: false, data: updatedCompany });
}

module.exports = {
  registerNewCompanyService,
  getOwnCompanyService,
  updateOwnCompanyService,
  singleJobService,
  applicationServices,
  singleApplicationService,
  applicationStatusUpdateService,
  companyAnalyticService,
  companiesService,
  verifyCompanyStatus,
};

// module.exports = { registerNewCompanyService };
