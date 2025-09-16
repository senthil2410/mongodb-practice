import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  _id: String, 
  name: { type: String, required: true },
  price: { type: Number, required: true }
});

const products = mongoose.model("user", ProductSchema);

export default products;

