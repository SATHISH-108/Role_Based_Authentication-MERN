import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // email: { type: String, required: true },
    email: {
      type: String,
      unique: true,
      required: [true, "Email is required"],
    },
    role: {
      type: String,
      required: true,
      enum: ["Admin", "Doctor", "Patient"],
    },
  },
  {
    timestamps: true,
  }
);
const UserModel = mongoose.models.User || mongoose.model("Users", userSchema);
export default UserModel;
