const {
  registerNewCompanyService,
  getOwnCompanyService,
  updateOwnCompanyService,
  singleJobService,
  applicationServices,
  singleApplicationService,
  applicationStatusUpdateService,
  companyAnalyticService,
  companiesService,
  verifyCompanyStatus,
} = require('../services/company.service');
const { jobApplicantService } = require('../services/jobs.service');

async function registerNewCompany(req, res) {
  await registerNewCompanyService(req, res);
}

async function getOwnCompany(req, res) {
  await getOwnCompanyService(req, res);
}

async function updateOwnCompany(req, res) {
  await updateOwnCompanyService(req, res);
}

async function singleJob(req, res) {
  await singleJobService(req, res);
}

async function jobApplicant(req, res) {
  await jobApplicantService(req, res);
}

async function applications(req, res) {
  await applicationServices(req, res);
}

async function singleApplication(req, res) {
  await singleApplicationService(req, res);
}

async function applicationStatusUpdate(req, res) {
  await applicationStatusUpdateService(req, res);
}

async function companyAnalytics(req, res) {
  await companyAnalyticService(req, res);
}

async function verifyCompany(req, res) {
  await verifyCompanyStatus(req, res);
}

async function companies(req, res) {
  await companiesService(req, res);
}

module.exports = {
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
};
