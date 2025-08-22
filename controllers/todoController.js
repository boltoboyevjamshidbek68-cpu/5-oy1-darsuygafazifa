import { listTodos, createTodo, toggleTodo, updateTodo, deleteTodo } from "../models/todoStore.js";

export function getAll(req, res) {
  res.json({ ok: true, todos: listTodos(req.user.id) });
}

export function createOne(req, res) {
  const todo = createTodo(req.user.id, req.body.title);
  res.status(201).json({ ok: true, todo });
}

export function toggleOne(req, res) {
  const todo = toggleTodo(req.user.id, req.params.id);
  if (!todo) return res.status(404).json({ ok: false, message: "Todo not found" });
  res.json({ ok: true, todo });
}

export function updateOne(req, res) {
  const todo = updateTodo(req.user.id, req.params.id, req.body.title);
  if (!todo) return res.status(404).json({ ok: false, message: "Todo not found" });
  res.json({ ok: true, todo });
}

export function removeOne(req, res) {
  const ok = deleteTodo(req.user.id, req.params.id);
  if (!ok) return res.status(404).json({ ok: false, message: "Todo not found" });
  res.json({ ok: true });
}
