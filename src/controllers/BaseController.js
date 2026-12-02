const createError = require("http-errors");

class BaseController {
  constructor(model) {
    this.model = model;
  }

  create = async (req, res) => {
    const data = await this.model.create(req.body);
    res.status(201).json({ success: true, data });
  };

  getAll = async (req, res) => {
    const { page, limit } = req.pagination;
    const [data, total] = await Promise.all([
      this.model
        .find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
    ]);

    res.json({
      success: true,
      data,
    });
  };

  getById = async (req, res) => {
    const data = await this.model.findById(req.params.id);
    if (!data) throw createError(404, "Not found");
    res.json({ success: true, data });
  };

  update = async (req, res) => {
    const data = await this.model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!data) throw createError(404, "Not found");
    res.json({ success: true, data });
  };

  delete = async (req, res) => {
    const data = await this.model.findByIdAndDelete(req.params.id);
    if (!data) throw createError(404, "Not found");
    res.json({ success: true, data });
  };
}

module.exports = {
  BaseController,
};
