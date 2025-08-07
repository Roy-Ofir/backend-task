import { Router } from "express";
import { postController } from "./post.controller.js";
import { postSchema } from "./post.validator.js";

export const postRouter = Router();

const validatePost = (postNameV, userIdV, textV, mediaV, likesV) => {
  const result = postSchema.validate({
    postName: postNameV,
    userId: userIdV,
    text: textV,
    media: mediaV,
    likes: likesV,
  });
  return !result.error;
};

postRouter.post(
  "",
  (req, res, next) => {
    if (
      validatePost(
        req.query.postName,
        req.query.userId,
        req.query.text,
        req.query.media,
        req.query.likes
      )
    ) {
      return next();
    } else {
      return res.status(400).json({ error: "Invalid post data" });
    }
  },
  postController.create
);

postRouter.get("", postController.getAll);

postRouter.get("/byId", postController.getById);

postRouter.put(
  "",
  (req, res, next) => {
    if (
      validatePost(
        req.query.postName,
        req.query.userId,
        req.query.text,
        req.query.media,
        req.query.likes
      )
    ) {
      return next();
    } else {
      return res.status(400).json({ error: "Invalid post data" });
    }
  },
  postController.update
);

postRouter.delete("", postController.delete);
