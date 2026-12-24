const { default: mongoose } = require('mongoose');
const { ApiError } = require('../utils/error.object');
const { validateApplicant } = require('../validators/applicant.validator');
const { Applicant } = require('../models/applicant.model');

async function registerApplicantService(req, res) {
  // return res.send('register applicant');
  // validate id
  const { id } = req.user;

  if (!mongoose.isObjectIdOrHexString(id))
    throw new ApiError('invalid resource ID', 400);

  const { error } = validateApplicant({ ...req.body, user: id });
  if (error) {
    const errorMessage = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message,
    }));

    return res.status(200).json({ success: false, message: errorMessage });
  }

  // find whether profile exist

  const existedUser = await Applicant.findOne({ user: id });

  if (existedUser)
    throw new ApiError('User already existed in the database', 400);

  // save new  applicant
  const newApplicant = await Applicant.create({ ...req.body, user: id });

  return res.status(200).json({ success: true, data: newApplicant });
}
module.exports = { registerApplicantService };
