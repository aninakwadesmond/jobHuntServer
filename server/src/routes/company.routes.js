const { Router } = require('express');
const { registerNewCompany } = require('../controllers/comapany.controller');
const { validateAuthorizeUsers } = require('../auth/user.auth');

const companyRoutes = Router();

companyRoutes.route('/').post([validateAuthorizeUsers], registerNewCompany);

module.exports = { companyRoutes };
