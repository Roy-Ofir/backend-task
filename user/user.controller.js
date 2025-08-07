import { userManager } from "./user.manager.js";
import status from "http-status";

export const userController = {
  get: async (req, res) => {
    res.json(await userManager.get());
  },

  create: async (req, res) => {
    res.json(
      await userManager.create(req.query).catch((err) => {
        throw status[400] + ", " + err;
      })
    );
  },
};
