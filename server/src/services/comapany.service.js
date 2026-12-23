<<<<<<< HEAD
const { default: mongoose } = require('mongoose');
const { Company } = require('../models/company.model');
const { ApiError } = require('../utils/error.object');
const { validateCompany } = require('../validators/company.validator');
// const mongoose = reuq
=======
const { Company } = require('../models/company.model');
const { ApiError } = require('../utils/error.object');
const { validateCompany } = require('../validators/company.validator');
>>>>>>> origin/main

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

  return res.status(200).json({ success: true, data: newCompany });

  // return res.status(200).send('ready to be saved to db');
}

<<<<<<< HEAD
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

  const company = await Company.find({ owner: id });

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

module.exports = {
  registerNewCompanyService,
  getOwnCompanyService,
  updateOwnCompanyService,
};
=======
module.exports = { registerNewCompanyService };
>>>>>>> origin/main
