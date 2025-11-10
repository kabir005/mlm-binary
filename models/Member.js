import mongoose from "mongoose";
const memberSchema = new mongoose.Schema({
  member_code: { type: String, unique: true, index: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  password: { type: String, required: true },
  sponsor_code: { type: String, required: true },
  position: { type: String, enum: ["Left", "Right"], required: true },
  left_member: { type: String, default: null },
  right_member: { type: String, default: null },
  left_count: { type: Number, default: 0 },
  right_count: { type: Number, default: 0 },
  join_date: { type: Date, default: Date.now }
}, { timestamps: true });
export default mongoose.model("Member", memberSchema);