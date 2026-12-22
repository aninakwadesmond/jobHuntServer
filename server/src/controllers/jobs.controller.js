const { createJobService } = require('../services/jobs.service');

async function createJob(req, res) {
  await createJobService(req, res);
}

module.exports = { createJob };
