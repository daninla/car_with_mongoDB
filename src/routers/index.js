const { Router } = require("express");
const typeRouter = require("./typeRouter");
const carRouter = require("./carRouter");

const router = Router();

router.use("/types", typeRouter);
router.use("/cars", carRouter);

module.exports = router;
