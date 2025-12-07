import Joi from "joi";

export default {
  registration: {
    body: Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().min(8).max(32).required(),
      username: Joi.string().min(2).max(10).required(),
      address: Joi.object({
        city: Joi.string().required(),
        state: Joi.string().required(),
        country: Joi.string().required(),
      }).optional().allow(null),
    }),
  },

  login: {
    body: Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().min(8).max(32).required(),
    }),
  },
};