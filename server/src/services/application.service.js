const { Application } = require('../models/application.model');
const { validateApplication } = require('../validators/application.validator');

async function applicationService(req, res) {
  const { error } = validateApplication(req.body);
  if (error) {
    const errorMessage = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message,
    }));

    return res.status(400).json({ success: false, message: errorMessage });
  }

  const newApplicant = await Application.create(req.body);
  return res.status(200).json({ success: true, data: newApplicant });
}

module.exports = { applicationService };
