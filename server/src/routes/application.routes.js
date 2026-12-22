const { Router } = require('express');
const { application } = require('../controllers/application.controller');

const applicationRoutes = Router();

applicationRoutes.route('/').post(application);

module.exports = { applicationRoutes };
