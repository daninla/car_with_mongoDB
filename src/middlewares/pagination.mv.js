const createError = require("http-errors");
const { paginationSchema } = require("../utils/validationSchema");

exports.pagination = async (req, res, next) => {
  try {
    const { page, limit } = await paginationSchema.validate(
      {
        page: req.query.page,
        limit: req.query.limit,
      },
      { abortEarly: false },
    );

    const skip = (page - 1) * limit;

    if (!Number.isSafeInteger(skip)) {
      throw createError(400, "Слишком большой номер страницы");
    }

    req.pagination = { page, limit, skip };
    next();
  } catch (error) {
    next(error);
  }
};
