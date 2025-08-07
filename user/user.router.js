import { Router } from "express";
import { userController } from "./user.controller.js";
import { userSchema } from "./user.validator.js";
import status from "http-status";

export const userRouter = Router();

const validateUser = (usernameV, displayNameV) => {
  const result = userSchema.validate({
    username: usernameV,
    displayName: displayNameV,
  });
  const isValid = !result.error;
  return isValid;
};

userRouter.get("", userController.get);

userRouter.post(
  "",
  (req, res, next) => {
    if (validateUser(req.query.username, req.query.displayName)) {
      return next();
    } else {
      return res.status(400).json({ error: "Invalid user data" });
    }
  },
  userController.create
);
