import jwt from "jsonwebtoken";

export function generateToken(user) {
  const payload = { id: user.id, username: user.username };
  const secret = process.env.JWT_SECRET || "devsecret";
  return jwt.sign(payload, secret, { expiresIn: "7d" });
}
