const Joi = require('joi');

function validateApplication(body) {
  const schema = Joi.object({
    applicant: Joi.string().hex().required().trim(),
    job: Joi.string().hex().required().trim(),
    company: Joi.string().hex().required().trim(),
    resume: Joi.object({
      url: Joi.string().trim().min(3).required(),
      public_id: Joi.string().trim().min(3).required(),
    }).required(),
    coverLetter: Joi.object({
      url: Joi.string().trim().min(3).required(),
      public_id: Joi.string().trim().min(3).required(),
    }).required(),
  });

  return schema.validate(body, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: false,
    convert: true,
  });
}

module.exports = { validateApplication };
