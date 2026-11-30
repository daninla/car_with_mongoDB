require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

const errorHandler = require("./src/middlewares/errorHandler.mv");

app.use(express.json());
app.use(cors());
app.use(errorHandler());
app.use(pagination);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
