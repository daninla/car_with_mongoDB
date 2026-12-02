require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");

const app = express();

const { errorHandler, notFound } = require("./src/middlewares/errorHandler.mv");
const carRouter = require("./src/routers/carRouter");

require("./src/db/models");

app.use(express.json());
app.use(cors());
app.use("/api/cars", carRouter);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

http.createServer(app).listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
