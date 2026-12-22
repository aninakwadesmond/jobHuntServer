const Joi = require('joi');

function validateJob(body) {
  const schema = Joi.object({
    employer: Joi.string().hex().required(),
    title: Joi.string().trim().min(3).max(50).required(),
    slug: Joi.array().required(),
    description: Joi.string().trim().min(10).required(),
    responsibilities: Joi.array(),
    requirement: Joi.array().required(),
    qualification: Joi.array().required(),
    category: Joi.string().trim().min(2).required(),
    employmentType: Joi.string()
      .valid('full-time', 'part-time', 'contract', 'internship')
      .required(),
    experienceLevel: Joi.string().valid('entry', 'mid', 'senior').required(),

    location: Joi.object({
      country: Joi.string().trim().min(3),
      city: Joi.string().trim().min(3),
      address: Joi.string().trim().min(3),
      remote: Joi.boolean(),
    }).required(),
    salary: Joi.object({
      min: Joi.number().required(),
      max: Joi.number().required(),
      currency: Joi.string().trim(),
      negotiable: Joi.boolean(),
    }).required(),
    skills: Joi.array().required(),
    applicationDeadline: Joi.string(),
  });

  return schema.validate(body, {
    allowUnknown: true,
    abortEarly: false,
    stripUnknown: false,
    convert: true,
  });
}

module.exports = { validateJob };
