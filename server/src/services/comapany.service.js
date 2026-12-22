const { Company } = require('../models/company.model');
const { ApiError } = require('../utils/error.object');
const { validateCompany } = require('../validators/company.validator');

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

module.exports = { registerNewCompanyService };
