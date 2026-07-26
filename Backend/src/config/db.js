const mongoose = require("mongoose");

async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Server connected to DB");
  } catch (err) {
    console.error("❌ Error connecting to DB:");
    console.error(err); // <-- Actual error print hoga
    process.exit(1);
  }
}

module.exports = connectToDB;