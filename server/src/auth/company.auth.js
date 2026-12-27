const jwt = require('jsonwebtoken');
const { ApiError } = require('../utils/error.object');

function validateCompanyToken(req, res, next) {
  console.log('token hit');
  const token = req.cookies?.companyID || req.headers?.comapanyID;

  console.log(
    'token',
    token,
    'cookies',
    req.cookies?.companyID,
    req.cookie?.companyID,
  );
  if (!token) throw new ApiError('Unathourized !. Access denied', 400);

  const decode = jwt.decode(token, process.env.JWT_SECRET_KEY);

  if (!decode) throw new ApiError('Unathorized ! Inavid token');

  req.company = decode;

  next();
}

module.exports = { validateCompanyToken };
