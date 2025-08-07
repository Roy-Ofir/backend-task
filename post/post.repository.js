import mongoose from "mongoose";
await mongoose.connect("mongodb://127.0.0.1:27017/DB");

const Schema = mongoose.Schema;
const postSchema = new Schema(
  {
    postName: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    text: { type: String, required: true },
    media: String,
    likes: { type: Number, default: 0 },
  },
  { versionKey: false, timestamps: { createdAt: true } }
);

const Post = mongoose.model("Post", postSchema);

export const postRepository = {
  create: async (post) => {
    await Post.create(post);
  },

  getAll: async () => await Post.find(),

  getById: async (id) => await Post.findById(id),

  update: async (id, postPayload) =>
    await Post.findByIdAndUpdate(id, postPayload),

  delete: async (id) => await Post.findByIdAndDelete(id),
};
