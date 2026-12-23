const {
  createJobService,
  getJobServices,
  jobServices,
  getSingleJobServices,
  updateSingleServices,
} = require('../services/jobs.service');

async function createJob(req, res) {
  await createJobService(req, res);
}

async function getJob(req, res) {
  await getJobServices(req, res);
}

async function jobs(req, res) {
  await jobServices(req, res);
}

async function getSingleJob(req, res) {
  await getSingleJobServices(req, res);
}
async function updateSingle(req, res) {
  await updateSingleServices(req, res);
}

module.exports = {
  createJob,
  getJob,
  getJobServices,
  jobs,
  getSingleJob,
  updateSingle,
};
