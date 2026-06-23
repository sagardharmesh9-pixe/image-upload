const { Schema, model } = require("mongoose");

const userSchema = new Schema(
  {
    filename: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
    },
    path: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
    },
    type: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

const UserModel = model("User", userSchema);

module.exports = UserModel;
