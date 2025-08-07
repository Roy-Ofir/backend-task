import Joi from "joi";

export const userSchema = Joi.object({
  username: Joi.string().alphanum().required(),
  displayName: Joi.string().required(),
}).unknown(false);

