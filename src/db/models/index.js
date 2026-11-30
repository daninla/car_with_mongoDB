const path = require("path");
const fs = require("fs");

const mongoose = require("mongoose");

const basename = path.basename(__filename);
const pathConfig = path.join(__dirname, "../../config/mongoConfig.js");
const { development } = require(pathConfig);

mongoose
  .connect(
    `mongodb://${development.host}:${development.port}/${development.dbName}`,
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });

const db = {};

fs.readdirSync(__dirname)
  .filter((file) => {
    return (
      file.indexOf(".") !== 0 && file !== basename && file.slice(-3) === ".js"
    );
  })
  .forEach((file) => {
    const model = require(path.join(__dirname, file));
    db[model.modelName] = model;
  });

db.mongoose = mongoose;
module.exports = db;
