const { Router } = require('express');
<<<<<<< HEAD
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
=======
const { registerNewCompany } = require('../controllers/comapany.controller');
const { validateAuthorizeUsers } = require('../auth/user.auth');

const companyRoutes = Router();

companyRoutes.route('/').post([validateAuthorizeUsers], registerNewCompany);
>>>>>>> origin/main

module.exports = { companyRoutes };
