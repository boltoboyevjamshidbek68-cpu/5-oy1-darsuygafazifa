let _todoId = 1;
const store = new Map();

export function listTodos(userId) {
  return (store.get(userId) || []).slice().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function createTodo(userId, title) {
  const todo = { id: String(_todoId++), title, completed: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  const arr = store.get(userId) || [];
  arr.push(todo);
  store.set(userId, arr);
  return todo;
}

export function toggleTodo(userId, id) {
  const arr = store.get(userId) || [];
  const t = arr.find(x => x.id === id);
  if (!t) return null;
  t.completed = !t.completed;
  t.updatedAt = new Date().toISOString();
  return t;
}

export function updateTodo(userId, id, title) {
  const arr = store.get(userId) || [];
  const t = arr.find(x => x.id === id);
  if (!t) return null;
  t.title = title;
  t.updatedAt = new Date().toISOString();
  return t;
}

export function deleteTodo(userId, id) {
  const arr = store.get(userId) || [];
  const idx = arr.findIndex(x => x.id === id);
  if (idx === -1) return false;
  arr.splice(idx, 1);
  store.set(userId, arr);
  return true;
}
