// <<<<<<< HEAD
const {
  createJobService,
  getJobServices,
  jobServices,
  getSingleJobServices,
  updateSingleServices,
  jobApprovalService,
} = require('../services/jobs.service');
// =======
// const { createJobService } = require('../services/jobs.service');
// >>>>>>> origin/main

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
async function jobApproval(req, res) {
  await jobApprovalService(req, res);
}

module.exports = {
  createJob,
  getJob,
  getJobServices,
  jobs,
  getSingleJob,
  updateSingle,
  jobApproval,
};
