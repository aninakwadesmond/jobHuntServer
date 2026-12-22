const { Job } = require('../models/job.model');
const { validateJob } = require('../validators/job.validator');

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

module.exports = { createJobService };
