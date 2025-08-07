import express from "express";
import { userRouter } from "./user/user.router.js";
import { postRouter } from "./post/post.router.js";

const port = 8080;
const app = express();
const router = express.Router();

router.use("/users", userRouter);
router.use("/posts", postRouter);

app.use("", router);

app.listen(port, () => {
  console.log("listening on port " + port);
});
