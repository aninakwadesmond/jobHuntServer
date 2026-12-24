const Joi = require('joi');

function validateApplicant(body) {
  const schema = Joi.object({
    user: Joi.string().hex().trim().required(),
    headline: Joi.string().trim().required(),
    phone: Joi.string()
      .trim()
      .pattern(/^(0[235]| \+233[235])\d{8}$/)
      .messages({
        'string.required': 'Phone number required !',
        'string.pattern.base':
          'Phone number must be of the this kind 0248490032 or +233248490032',
        'string.any': 'Phone number required !',
      })
      .required(),
    location: Joi.object({
      country: Joi.string(),
      city: Joi.string(),
    }).required(),
    education: Joi.array()
      .items(
        Joi.object({
          institution: Joi.string(),
          qualification: Joi.string(),
          fieldOfStudy: Joi.string(),
          startDate: Joi.string(),
          endDate: Joi.string(),
        }),
      )
      .required(),

    experience: Joi.array()
      .items(
        Joi.object({
          company: Joi.string(),
          position: Joi.string(),
          description: Joi.string(),
          startDate: Joi.string(),
          endDate: Joi.string(),
          currentlyWorking: Joi.boolean(),
        }),
      )
      .required(),
  });

  return schema.validate(body, {
    allowUnknown: true,
    stripUnknown: false,
    abortEarly: false,
    convert: true,
  });
}

module.exports = { validateApplicant };
