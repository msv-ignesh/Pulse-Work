const mongoose = require("mongoose");
require("dotenv").config();
exports.connect = async () => {
  try {
    await mongoose.connect(
    process.env.DATABASE,
    );
    console.log("Connection is successful");
  } catch (e) {
    console.log("Not able to connect");
  }
};