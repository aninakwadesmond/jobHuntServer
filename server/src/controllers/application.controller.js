const { applicationService } = require('../services/application.service');

async function application(req, res) {
  await applicationService(req, res);
}

module.exports = { application };
