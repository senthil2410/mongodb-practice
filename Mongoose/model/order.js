import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  _id: String, 
  customer: { type: String, required: true },
  items: [
    {
      productId: { type: String, required: true },
      quantity: { type: Number, required: true }
    }
  ]
});

const orders=mongoose.model('order',OrderSchema);

export default orders;





