const { Router } = require("express");
const typeController = require("../controllers/TypeController");

const typeRouter = Router();

typeRouter.get("/", typeController.getAll);
typeRouter.get("/:id", typeController.getById);

typeRouter.post("/", typeController.create);

typeRouter.patch("/:id", typeController.update);

typeRouter.delete("/:id", typeController.delete);

module.exports = typeRouter;
