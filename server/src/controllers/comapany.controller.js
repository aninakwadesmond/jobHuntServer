<<<<<<< HEAD
const {
  registerNewCompanyService,
  getOwnCompanyService,
  updateOwnCompanyService,
} = require('../services/comapany.service');
=======
const { registerNewCompanyService } = require('../services/comapany.service');
>>>>>>> origin/main

async function registerNewCompany(req, res) {
  await registerNewCompanyService(req, res);
}

<<<<<<< HEAD
async function getOwnCompany(req, res) {
  await getOwnCompanyService(req, res);
}

async function updateOwnCompany(req, res) {
  await updateOwnCompanyService(req, res);
}

module.exports = { registerNewCompany, getOwnCompany, updateOwnCompany };
=======
module.exports = { registerNewCompany };
>>>>>>> origin/main
