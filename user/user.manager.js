import { userRepository } from "./user.repository.js";

export const userManager = {
  create: async (user) => {
    const users = await userRepository.get();
    const usernames = [];
    users.forEach((user) => {
      usernames.push(user.username);
    });
    if (!usernames.includes(user.username)) {
      await userRepository.create(user);
    } else{
      throw "username already exists";
    }
  },
  get: userRepository.get,
  getById: userRepository.getById,
  update: userRepository.update,
  delete: userRepository.delete,
};
