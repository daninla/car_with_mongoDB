const { BaseController } = require("./BaseController");
const Type = require("../db/models/typeModel");

class TypeController extends BaseController {
  constructor() {
    super(Type);
  }

  getAll = async (req, res) => {
    const data = await this.model.find();

    res.json({
      success: true,
      data,
    });
  };
}

module.exports = new TypeController();
