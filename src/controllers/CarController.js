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

  updateLogo = async (req, res) => {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }
    const updatedCar = await this.model.findByIdAndUpdate(
      req.params.id,
      { logo: req.file.filename },
      { new: true },
    );
    if (!updatedCar) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }
    res.json({ success: true, data: updatedCar });
  };
}

module.exports = new CarController();
