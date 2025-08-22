import { createUser, verifyUser, getUserById } from "../models/userStore.js";
import { generateToken } from "../utils/generateToken.js";

export async function register(req, res, next) {
  try {
    const { username, password } = req.body;
    const user = await createUser(username, password);
    const token = generateToken(user);
    res.status(201).json({ ok: true, user, token });
  } catch (err) {
    err.status = 400;
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    const user = await verifyUser(username, password);
    if (!user) return res.status(401).json({ ok: false, message: "Invalid credentials" });
    const token = generateToken(user);
    res.json({ ok: true, user, token });
  } catch (err) {
    next(err);
  }
}

export async function me(req, res) {
  const user = getUserById(req.user.id);
  res.json({ ok: true, user });
}
