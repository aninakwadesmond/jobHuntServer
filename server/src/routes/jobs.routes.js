const { Router } = require('express');
<<<<<<< HEAD
const {
  createJob,
  getJob,
  jobs,
  getSingleJob,
  updateSingle,
} = require('../controllers/jobs.controller');
=======
const { createJob } = require('../controllers/jobs.controller');
>>>>>>> origin/main
const { validateAuthorizeUsers, isEmployer } = require('../auth/user.auth');

const jobsRoutes = Router();

<<<<<<< HEAD
jobsRoutes
  .route('/')
  .post([validateAuthorizeUsers, isEmployer], createJob)
  .get(getJob);

jobsRoutes.route('/me').get([validateAuthorizeUsers, isEmployer], jobs);

jobsRoutes
  .route('/:id')
  .get(getSingleJob)
  .patch([validateAuthorizeUsers, isEmployer], updateSingle);
=======
jobsRoutes.route('/').post([validateAuthorizeUsers, isEmployer], createJob);
>>>>>>> origin/main

module.exports = { jobsRoutes };
