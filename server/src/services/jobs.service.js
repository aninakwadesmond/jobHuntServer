const { default: mongoose } = require('mongoose');
const { Job } = require('../models/job.model');
const { validateJob } = require('../validators/job.validator');
const { ApiError } = require('../utils/error.object');
const { Application } = require('../models/application.model');
const { Applicant } = require('../models/applicant.model');

async function createJobService(req, res) {
  // validate req body
  const { error } = validateJob(req.body);
  console.log('error found', error);
  if (error) {
    const errorMessage = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message,
    }));

    return res.status(400).json({ success: false, message: errorMessage });
  }

  const createdJob = await Job.create({ ...req.body });
  return res.status(200).json({ success: true, data: createdJob });

  // create new job request/draft
}

async function getJobServices(req, res) {
  // filter by search query
  let {
    title = '',
    location = '',
    employmentType = '',
    experienceLevel = '',
    minSalary = 0,
    maxSalary = 0,
    page = 1,
    limit = 4,
    sort = '',
    fields = '',
  } = req.query;

  const queryContainer = { title, employmentType, experienceLevel };

  const validQuery = {};

  Object.keys(queryContainer).forEach((field) => {
    if (field) {
      validQuery[field] = queryContainer[field];
    }
  });

  const data = Object.entries(validQuery).map((field) => ({
    [field[0]]: { $regex: field[1], $options: 'i' },
  }));

  let filter = [
    ...data,
    maxSalary !== undefined && {
      'salary.max': { $lte: Number(maxSalary) },
    },
    minSalary !== undefined && {
      'salary.min': { $gte: Number(minSalary) },
    },
  ];

  if (location) {
    location = { country: location, city: location, address: location };
    location = Object.entries(location).map((field, index) => ({
      [`location.${[field[0]]}`]: { $regex: field[1], $options: 'i' },
    }));

    filter = [...filter, ...location];
  }

  if (sort) {
    // .sort("name price createdAt")
    sort = sort.split(',').join(' ');
  }

  if (fields) {
    // select(name price title)
    fields = fields.split(',').join(' ');
  }

  console.log('filter', filter);

  let skip = (page - 1) * limit;

  const result = await Job.countDocuments();

  if (skip >= result) {
    skip = 0;
  }

  console.log('req.query', req.query);

  const jobs = await Job.find({ $and: filter })
    .sort(sort || '-createdAt')
    .skip(skip)
    .limit(limit)
    .select(fields)
    .lean();

  return res.status(200).json({
    success: true,

    result,
    pagination: { page, limit, pages: Math.ceil(result / limit) },

    data: jobs,
  });
}

async function jobServices(req, res) {
  const { id } = req.user;

  if (!mongoose.isObjectIdOrHexString(id))
    throw new ApiError('invalid resource ID', 400);

  const jobs = await Job.find({ owner: id });

  const results = jobs.length;
  const page = req.params?.page * 1 || 1;
  const limit = req.params?.limit * 1 || 10;

  let skip = (page - 1) * limit;

  if (skip >= results) {
    skip = 0;
  }

  if (jobs.length === 0)
    return res
      .status(300)
      .json({ success: false, data: jobs, message: 'No jobs created !' });

  return res.status(200).json({
    success: true,
    data: {
      pagination: { page, limit, pages: Math.ceil(results / limit) },
      jobs,
    },
  });
}

async function getSingleJobServices(req, res) {
  // validate id

  if (!mongoose.isObjectIdOrHexString(req.params?.id))
    throw new ApiError('invalid resource ID', 400);

  // find single job

  const { id } = req.params;
  const job = await Job.findById(id);

  if (!job) throw new ApiError('No resource found !', 400);

  return res.status(200).json({ success: true, data: job });
}

async function updateSingleServices(req, res) {
  // validate id
  if (!mongoose.isObjectIdOrHexString(req.params?.id))
    throw new ApiError('invalid resource ID', 400);
  // find and update

  const { id } = req.params;

  const updatedJob = await Job.findByIdAndUpdate(id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });

  if (!updatedJob) throw new ApiError('Not Found !', 404);

  return res.status(200).json({ success: true, data: updatedJob });
  // return responds
}

async function jobApprovalService(req, res) {
  // return res.send('aproval check');

  // validate the id
  if (!mongoose.isObjectIdOrHexString(req.params?.id))
    throw new ApiError('invalid resource ID', 400);
  // find the job

  const { id } = req.params;

  let job = await Job.findById(id);

  if (!job) throw new ApiError('No resource Found !', 400);

  if (job.status !== 'draft') throw new ApiError('job  is under review!', 400);

  // set the status  to pending intead of  draft
  job = await Job.findByIdAndUpdate(
    id,
    { $set: { status: 'pending' } },
    { returnDocument: 'after', runValidator: true },
  );

  return res.status(200).json({ success: true, data: job });
}

async function jobApplicantService(req, res) {
  if (!mongoose.isObjectIdOrHexString(req.params?.id))
    throw new ApiError('invalid resource ID', 400);

  // find the job applicant from the application

  const { id } = req.params;
  console.log('beforeId', id);
  const jobs = await Application.find({ job: id }).select('applicant -_id');

  const applicationIds = jobs.map((application) => {
    return application['applicant'];
  });

  console.log('applicationIDs', applicationIds);

  // console.log('after', id);

  // find the applicant  profile

  const applicants = await Applicant.find({ user: { $in: applicationIds } });

  return res
    .status(200)
    .json({ success: true, data: { jobs, applicationIds, applicants } });
}

async function getJobsAnalysisService(req, res) {
  const [
    totalJobs,
    published,
    pending,
    rejected,
    draft,
    closed,
    expired,
    totalCategory,
    jobByLocation,
    jobByEmploymentType,
  ] = await Promise.all([
    Job.countDocuments(),
    Job.countDocuments({ status: 'published' }),
    Job.countDocuments({ status: 'pending' }),
    Job.countDocuments({ status: 'rejected' }),
    Job.countDocuments({ status: 'draft' }),
    Job.countDocuments({ status: 'closed' }),
    Job.countDocuments({ status: 'expired' }),
    Application.aggregate([
      { $match: { status: 'submitted' } },
      { $group: { _id: '$company', totalApplication: { $sum: 1 } } },
      {
        $lookup: {
          from: 'jobs',
          localField: '_id',
          foreignField: 'employer',
          as: 'employers',
        },
      },

      {
        $project: {
          job: { $first: '$employers.title' },
          totalApplication: 1,
          _id: 0,
        },
      },
    ]),

    Job.aggregate([
      {
        $match: {
          status: {
            $in: ['draft', 'pending', 'published', 'rejected', 'expired'],
          },
        },
      },
      { $group: { _id: '$location.country', totaljobs: { $sum: 1 } } },
      { $project: { location: '$_id', totaljobs: 1, _id: 0 } },
    ]),

    Job.aggregate([
      {
        $match: {
          status: {
            $in: ['draft', 'pending', 'published', 'rejected', 'closed'],
          },
        },
      },
      { $group: { _id: '$employmentType', totalJobs: { $sum: 1 } } },
      { $project: { employmentType: '$_id', totalJobs: 1, _id: 0 } },
    ]),
  ]);

  const data = {
    totalJobs,
    published,
    pending,
    rejected,
    draft,
    closed,
    expired,
    totalCategory,
    jobByLocation,
    jobByEmploymentType,
  };

  return res.status(200).json({ success: true, data });
}
module.exports = {
  createJobService,
  getJobServices,
  jobServices,
  getSingleJobServices,
  updateSingleServices,
  jobApprovalService,
  jobApplicantService,
  getJobsAnalysisService,
};

// module.exports = { createJobService };
