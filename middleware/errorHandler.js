export default function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || "Server error";
  if (process.env.NODE_ENV !== "test") {
    console.error("Error:", err);
  }
  res.status(status).json({ ok: false, message });
}
