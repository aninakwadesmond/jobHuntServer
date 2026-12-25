const { Router } = require('express');
// <<<<<<< HEAD
const {
  createJob,
  getJob,
  jobs,
  getSingleJob,
  updateSingle,
  jobApproval,
  getJobsAnalysis,
} = require('../controllers/jobs.controller');

const {
  validateAuthorizeUsers,
  isEmployer,
  isAdmin,
} = require('../auth/user.auth');

const jobsRoutes = Router();

// <<<<<<< HEAD
jobsRoutes
  .route('/')
  .post([validateAuthorizeUsers, isEmployer], createJob)
  .get(getJob);

jobsRoutes.route('/me').get([validateAuthorizeUsers, isEmployer], jobs);

jobsRoutes
  .route('/:id')
  .get(getSingleJob)
  .patch([validateAuthorizeUsers, isEmployer], updateSingle);

jobsRoutes
  .route('/:id/submit')
  .post([validateAuthorizeUsers, isEmployer], jobApproval);

jobsRoutes
  .route('/admin/analytics/jobs')
  .get([validateAuthorizeUsers, isAdmin], getJobsAnalysis);

module.exports = { jobsRoutes };
