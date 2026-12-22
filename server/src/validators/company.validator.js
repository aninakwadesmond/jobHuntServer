const Joi = require('joi');

function validateCompany(body) {
  const schema = Joi.object({
    name: Joi.string().trim().min(2).required(),
    slug: Joi.array().required(),
    description: Joi.string().trim().min(10).required(),
    industry: Joi.string().trim().min(2).required(),
    website: Joi.string().trim().min(2).required(),
    email: Joi.string()
      .trim()
      .min(2)
      .email({ tlds: { allow: true } })
      .required(),
    phone: Joi.string()
      .trim()
      .pattern(/^(0[235]| \+233[235])\d{8}$/)
      .messages({
        'string.any': 'phone number required !',
        'string.pattern.base':
          'Phone number must be of this format 0502323243 or +233502323243',
      })
      .required(),

    location: Joi.object({
      country: Joi.string(),
      city: Joi.string(),
      address: Joi.string(),
    }).required(),
    logo: Joi.object({
      url: Joi.string(),
      public_id: Joi.string(),
    }).required(),
    companySize: Joi.string().trim().required(),
  });

  return schema.validate(body, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: false,
    convert: true,
  });
}

module.exports = { validateCompany };
