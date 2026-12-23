const { Router } = require('express');
const {
  registerNewCompany,
  getOwnCompany,
  updateOwnCompany,
} = require('../controllers/comapany.controller');
const { validateAuthorizeUsers, isEmployer } = require('../auth/user.auth');

const companyRoutes = Router();

companyRoutes
  .route('/')
  .post([validateAuthorizeUsers, isEmployer], registerNewCompany);

companyRoutes
  .route('/me')
  .get([validateAuthorizeUsers, isEmployer], getOwnCompany)
  .patch([validateAuthorizeUsers, isEmployer], updateOwnCompany);

module.exports = { companyRoutes };
