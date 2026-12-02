const { Router } = require("express");

const carController = require("../controllers/CarController");
const { pagination, multerCarLogo } = require("../middlewares/index");

const carRouter = Router();

carRouter.get("/", pagination, carController.getAll);
carRouter.get("/brand/:brand", carController.getByBrand);
carRouter.get("/color/:color", carController.getByColor);
carRouter.get("/:id", carController.getById);

carRouter.post("/", carController.create);

carRouter.patch("/:id", carController.update);
carRouter.patch(
  "/:id/logo",
  multerCarLogo.single("logo"),
  carController.updateLogo,
);

carRouter.delete("/:id", carController.delete);

module.exports = carRouter;
