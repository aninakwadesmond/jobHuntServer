const { Router } = require('express');
const { createJob } = require('../controllers/jobs.controller');
const { validateAuthorizeUsers, isEmployer } = require('../auth/user.auth');

const jobsRoutes = Router();

jobsRoutes.route('/').post([validateAuthorizeUsers, isEmployer], createJob);

module.exports = { jobsRoutes };
