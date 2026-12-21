const Joi = require('joi');
const passwordComplexity = require('joi-password-complexity');

const complexityOption = {
  min: 5,
  max: 50,
  lowerCase: 1,
  upperCase: 1,
  symbol: 1,
  numeric: 1,
  requirementCount: 1,
};

function validateUser(body) {
  const schema = Joi.object({
    firstName: Joi.string().trim().lowercase().min(3).max(50).required(true),

    lastName: Joi.string().trim().lowercase().min(3).max(50).required(true),

    email: Joi.string()
      .trim(true)
      .lowercase()
      .email({ tlds: { allow: false } })
      .required(),

    ghanaCard: Joi.string()
      .trim()
      .pattern(/^GHA-\d{9}-\d$/)
      .messages({
        'string.required': 'Email field is required',
        'string.pattern.base':
          "GhanaCard should follow this format 'GHA-123456789-2'",
        'string.any': 'Email field is required',
      }),

    password: passwordComplexity(complexityOption).required(),
    avatar: Joi.object({
      url: Joi.string().required().trim(),
      public_id: Joi.string().trim().required(),
    }).required(),

    role: Joi.string().valid('applicant', 'employer', 'admin').required(),
  });

  return schema.validate(body, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: false,
    convert: true,
  });
}

function validateUserLogin(body) {
  const schema = Joi.object({
    email: Joi.string()
      .trim()
      .min(4)
      .email({ tlds: { allow: false } })
      .required(),

    ghanaCard: Joi.string()
      .trim()
      .pattern(/^GHA-\d{9}-\d$/)
      .messages({
        'string.required': 'Ghanacard number required',
        'string.pattern.base':
          'Ghanacard number should in this format `GHA-123456789-1`',
      })
      .required(),

    password: passwordComplexity(complexityOption).required(),
  });

  return schema.validate(body, {
    abortEarly: false,
    stripUnknown: true,
    allowUnknown: false,
    convert: true,
  });
}

module.exports = { validateUser, validateUserLogin };
