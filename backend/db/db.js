const mongoose = require("mongoose");
require("dotenv").config();
exports.connect = async () => {
  try {
    await mongoose.connect(process.env.DATABASE);
    const User = require("../models/user");
    await User.updateMany(
      { role: "admin", approvalStatus: { $exists: false } },
      { $set: { approvalStatus: "approved" } },
    );
    const superAdminExists = await User.exists({ isSuperAdmin: true });
    if (!superAdminExists) {
      const firstAdmin = await User.findOne({
        role: "admin",
        approvalStatus: "approved",
      }).sort({ _id: 1 });
      if (firstAdmin) {
        firstAdmin.isSuperAdmin = true;
        firstAdmin.approvalStatus = "approved";
        firstAdmin.status = true;
        await firstAdmin.save();
      }
    }
    console.log("Connection is successful");
  } catch (e) {
    console.error("Database connection failed:", e);
    throw e;
  }
};
