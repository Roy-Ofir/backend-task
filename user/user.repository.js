import mongoose from "mongoose";
// import { useReducer } from "react";
await mongoose.connect("mongodb://127.0.0.1:27017/DB");

const Schema = mongoose.Schema;
const userSchema = new Schema(
  {
    username: { type: String, required: true },
    displayName: { type: String, required: true },
  },
  { versionKey: false }
);

const User = mongoose.model("User", userSchema);

export const userRepository = {
  create: async (user) => await User.create(user),

  get: async () => await User.find(),

  getById: async (id) => await User.findById(id),

  update: async (id, userPayload) =>
    await User.findByIdAndUpdate(id, userPayload),

  delete: async (id) => await User.findByIdAndDelete(id),
};
