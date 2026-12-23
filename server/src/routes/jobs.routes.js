const { Router } = require('express');
const {
  createJob,
  getJob,
  jobs,
  getSingleJob,
  updateSingle,
} = require('../controllers/jobs.controller');
const { validateAuthorizeUsers, isEmployer } = require('../auth/user.auth');

const jobsRoutes = Router();

jobsRoutes
  .route('/')
  .post([validateAuthorizeUsers, isEmployer], createJob)
  .get(getJob);

jobsRoutes.route('/me').get([validateAuthorizeUsers, isEmployer], jobs);

jobsRoutes
  .route('/:id')
  .get(getSingleJob)
  .patch([validateAuthorizeUsers, isEmployer], updateSingle);

module.exports = { jobsRoutes };
