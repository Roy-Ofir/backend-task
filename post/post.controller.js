import { postManager } from "./post.manager.js";
import status from "http-status";

export const postController = {
  create: async (req, res) => {
    res.json(
      await postManager.create(req.query).catch((err) => {
        throw status[400] + ", " + err;
      })
    );
  },

  getAll: async (req, res) => {
    res.json(await postManager.getAll());
  },

  getById: async (req, res) => {
    res.json(await postManager.getById(req.query.id));
  },

  update: async (req, res) => {
    res.json(await postManager.update(req.query.id, req.query));
  },

  delete: async (req, res) => {
    res.json(await postManager.delete(req.query.id));
  },
};
