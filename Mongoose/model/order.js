import mongoose from "mongoose";
import User from "./user.js";

const OrderSchema = new mongoose.Schema({
 
  customer: { type: mongoose.Schema.ObjectId,ref:"User",required:true},
  items: [
    {
      productId: { type: mongoose.Schema.ObjectId,ref:"products", required: true },
      quantity: { type: Number, required: true }
    }
  ]
});

const orders=mongoose.model('order',OrderSchema);

export default orders;





