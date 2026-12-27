const { Router } = require('express');
// <<<<<<< HEAD
const {
  registerNewCompany,
  getOwnCompany,
  updateOwnCompany,
  singleJob,
  jobApplicant,
  applications,
  singleApplication,
  applicationStatusUpdate,
  companyAnalytics,
  companies,
  verifyCompany,
} = require('../controllers/company.controller');
const {
  validateAuthorizeUsers,
  isEmployer,
  isAdmin,
  isEmployeeOrApplicant,
} = require('../auth/user.auth');
const { validateCompanyToken } = require('../auth/company.auth');

const companyRoutes = Router();

companyRoutes
  .route('/')
  .post([validateAuthorizeUsers, isEmployer], registerNewCompany)
  .get([validateAuthorizeUsers, isAdmin], companies);

companyRoutes
  .route('/me')
  .get([validateAuthorizeUsers, isEmployer], getOwnCompany)
  .patch([validateAuthorizeUsers, isEmployer], updateOwnCompany);

companyRoutes.route('/applications').get([validateCompanyToken], applications);

companyRoutes
  .route('/applications/:id')
  .get([validateCompanyToken], singleApplication);

companyRoutes.route('/analytics').get([validateCompanyToken], companyAnalytics);

companyRoutes.route('/:id').get([validateAuthorizeUsers, isAdmin], singleJob);

companyRoutes
  .route('/:id/:status')
  .post([validateAuthorizeUsers, isAdmin], verifyCompany);

companyRoutes
  .route('/:id/applicants')
  .get([validateAuthorizeUsers], jobApplicant);
companyRoutes
  .route('/:id/status/:statusType')
  .post([validateCompanyToken], applicationStatusUpdate);

// isEmployeeOrApplicant

module.exports = { companyRoutes };
