const { registerNewCompanyService } = require('../services/comapany.service');

async function registerNewCompany(req, res) {
  await registerNewCompanyService(req, res);
}

module.exports = { registerNewCompany };
