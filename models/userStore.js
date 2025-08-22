import bcrypt from "bcryptjs";

let _id = 1;
const users = []; // { id, username, passwordHash, createdAt }

export async function createUser(username, password) {
  const exists = users.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (exists) throw new Error("Username already taken");
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: String(_id++), username, passwordHash, createdAt: new Date().toISOString() };
  users.push(user);
  return { id: user.id, username: user.username, createdAt: user.createdAt };
}

export async function verifyUser(username, password) {
  const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;
  return { id: user.id, username: user.username, createdAt: user.createdAt };
}

export function getUserById(id) {
  const user = users.find(u => u.id === id);
  if (!user) return null;
  return { id: user.id, username: user.username, createdAt: user.createdAt };
}
