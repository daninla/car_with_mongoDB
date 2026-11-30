const yup = require("yup");

exports.paginationSchema = yup.object().shape({
  page: yup.number().min(1).default(1),
  limit: yup.number().min(1).max(100).default(5),
});
