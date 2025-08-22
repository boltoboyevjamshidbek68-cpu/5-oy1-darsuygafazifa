export default function validate(schema) {
  return (req, res, next) => {
    const data = req.body || {};
    const errors = [];

    for (const [field, rules] of Object.entries(schema)) {
      const val = data[field];

      if (rules.required && (val === undefined || val === null || val === "")) {
        errors.push(`${field} is required`);
        continue;
      }
      if (val !== undefined && rules.type && typeof val !== rules.type) {
        errors.push(`${field} must be a ${rules.type}`);
      }
      if (val !== undefined && rules.min !== undefined && typeof val === "string" && val.length < rules.min) {
        errors.push(`${field} must be at least ${rules.min} chars`);
      }
      if (val !== undefined && rules.max !== undefined && typeof val === "string" && val.length > rules.max) {
        errors.push(`${field} must be at most ${rules.max} chars`);
      }
      if (val !== undefined && rules.enum && !rules.enum.includes(val)) {
        errors.push(`${field} must be one of: ${rules.enum.join(", ")}`);
      }
      if (rules.trim && typeof val === "string") {
        req.body[field] = val.trim();
      }
    }

    if (errors.length) {
      return res.status(400).json({ ok: false, message: "Validation failed", errors });
    }
    next();
  };
}
