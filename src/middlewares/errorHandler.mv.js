const createError = require("http-errors");
const mongoose = require("mongoose");
const yup = require("yup");

const { MongoServerError, MongoNetworkError } = mongoose.mongo;

// Приводим любую ошибку к http-error с понятным типом
const normalizeError = (err) => {
  // Уже http-error (в том числе от express.json при кривом JSON)
  if (createError.isHttpError(err)) {
    return err.type ? err : Object.assign(err, { type: "http" });
  }

  // Ошибка валидации схемы Mongoose
  if (err instanceof mongoose.Error.ValidationError) {
    const details = Object.fromEntries(
      Object.entries(err.errors).map(([field, e]) => [field, e.message]),
    );
    return createError(400, "Validation failed", {
      type: "validation",
      details,
    });
  }

  if (err instanceof yup.ValidationError) {
    const errors = err.inner.length ? err.inner : [err];
    const details = Object.fromEntries(
      errors.map(({ path, message }) => [path || "input", message]),
    );
    return createError(400, "Validation failed", {
      type: "validation",
      details,
    });
  }

  // Неверный тип значения или невалидный ObjectId
  if (err instanceof mongoose.Error.CastError) {
    return createError(400, `Invalid value for "${err.path}"`, {
      type: "cast",
    });
  }

  // Документ не найден (например, при orFail())
  if (err instanceof mongoose.Error.DocumentNotFoundError) {
    return createError(404, "Document not found", { type: "not_found" });
  }

  // Нарушение уникальности
  if (err instanceof MongoServerError && err.code === 11000) {
    return createError(409, "Duplicate key", {
      type: "duplicate",
      details: err.keyValue,
    });
  }

  // MongoDB недоступна
  if (
    err instanceof MongoNetworkError ||
    err.name === "MongoServerSelectionError"
  ) {
    return createError(503, "Database is unavailable", { type: "database" });
  }

  // Любая другая ошибка MongoDB
  if (err instanceof MongoServerError) {
    return createError(500, "Database error", { type: "database" });
  }

  // Всё остальное: баг в коде
  return createError(500, "Internal server error", { type: "server" });
};

const notFound = (req, res, next) => {
  next(createError(404, `Route ${req.method} ${req.originalUrl} not found`));
};

const errorHandler = (err, req, res, next) => {
  const error = normalizeError(err);
  const isServerError = error.status >= 500;

  if (isServerError) {
    console.error(err); // логируем оригинал, а не обёртку
  }

  res.status(error.status).json({
    success: false,
    error: {
      type: error.type,
      message: error.message,
      ...(error.details && { details: error.details }),
      ...(process.env.NODE_ENV !== "production" &&
        isServerError && {
          stack: err.stack,
        }),
    },
  });
};

module.exports = { notFound, errorHandler };
