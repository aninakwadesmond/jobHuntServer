const { Router } = require('express');
const { registerApplicant } = require('../controllers/applicant.comtroller');
const { validateAuthorizeUsers, isApplicant } = require('../auth/user.auth');

const applicant = Router();

applicant
  .route('/')
  .post([validateAuthorizeUsers, isApplicant], registerApplicant);

module.exports = { applicant };
