const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number
}, { timestamps: true });

// 👉 Tự tạo inventory khi tạo product
productSchema.post("save", async function(doc) {
  const Inventory = require("./Inventory");
  await Inventory.create({
    product: doc._id,
    stock: 0,
    reserved: 0,
    soldCount: 0
  });
});

module.exports = mongoose.model("Product", productSchema);