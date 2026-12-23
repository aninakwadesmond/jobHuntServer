const {
  registerNewCompanyService,
  getOwnCompanyService,
  updateOwnCompanyService,
} = require('../services/comapany.service');

async function registerNewCompany(req, res) {
  await registerNewCompanyService(req, res);
}

async function getOwnCompany(req, res) {
  await getOwnCompanyService(req, res);
}

async function updateOwnCompany(req, res) {
  await updateOwnCompanyService(req, res);
}

module.exports = { registerNewCompany, getOwnCompany, updateOwnCompany };
