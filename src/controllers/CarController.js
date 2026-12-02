const Car = require("../db/models/carModel");
const { BaseController } = require("./BaseController");

class CarController extends BaseController {
  constructor() {
    super(Car);
  }

  getByBrand = async (req, res) => {
    const data = await this.model.find({ brand: req.params.brand });
    res.json({ success: true, data });
  };

  getByColor = async (req, res) => {
    const data = await this.model.find({ color: req.params.color });
    res.json({ success: true, data });
  };
}

module.exports = new CarController();