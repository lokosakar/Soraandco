import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "member" },
  avatar: { type: String },
  // 🔥 INI BARU: Tempat nyimpen data keranjang
  cart: { type: Array, default: [] }, 
  createdAt: { type: Date, default: Date.now },
});

// Cek biar gak error model already compiled
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;