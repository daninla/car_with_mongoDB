const mongoose = require("mongoose");

const { Schema } = mongoose;

const typeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 2,
      maxlength: 40,
      enum: {
        values: [
          "легкові",
          "вантажні",
          "джипи",
          "кросовери",
          "спортивні",
          "військові",
          "концепти",
        ],
        message: "Недопустимый тип машины: {VALUE}",
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const TypeCar = mongoose.model("TypeCar", typeSchema);
module.exports = TypeCar;
