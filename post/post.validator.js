import Joi from "joi";

export const postSchema = Joi.object({
  postName: Joi.string().required(),
  userId: Joi.string(),
  text: Joi.string().max(200).required(),
  media: Joi.string().uri(),
  likes: Joi.number(),
}).unknown(false);
