const mongoose = require("mongoose");

const currentYear = new Date().getFullYear();

const carSchema = new mongoose.Schema(
  {
    brand: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 60,
    },
    model: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 80,
    },
    year: {
      type: Number,
      required: true,
      min: 1886,
      max: currentYear,
    },
    color: {
      type: String,
      trim: true,
      default: null,
    },
    engineType: {
      type: String,
      required: true,
      trim: true,
    },
    bodyworkType: {
      type: String,
      trim: true,
    },
    gearType: {
      type: String,
      required: true,
      trim: true,
      enum: ["Automatic", "Manual", "CVT", "Robot"],
    },
    isNew: {
      type: Boolean,
      required: true,
      default: false,
    },
    logo: {
      type: String,
      trim: true,
      default: null,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    typeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TypeCar",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Car = mongoose.model("Car", carSchema);
module.exports = Car;
