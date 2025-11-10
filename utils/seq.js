import Counter from "../models/Counter.js";
export const getNextMemberCode = async () => {
  const c = await Counter.findOneAndUpdate(
    { key: "member_code" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  const num = String(c.seq).padStart(4, "0");
  return `MBR${num}`;
};