const { registerApplicantService } = require('../services/applicant.service');

async function registerApplicant(req, res) {
  await registerApplicantService(req, res);
}

module.exports = { registerApplicant };
