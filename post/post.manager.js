import { userRepository } from "../user/user.repository.js";
import { postRepository } from "./post.repository.js";

export const postManager = {
  create: async (post) => {
    const users = await userRepository.get();
    const ids = [];
    users.forEach((user) => {
      usernames.push(user.id);
    });
    if (ids.includes(post.userId)) {
      postRepository.create(post);
    } else {
      throw "the creating user does not exist!";
    }
  },
  getAll: postRepository.getAll,
  getById: postRepository.getById,
  update: postRepository.update,
  delete: postRepository.delete,
};
