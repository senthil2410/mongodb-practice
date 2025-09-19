import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.ObjectId,ref:"User",required:true},
  items: [
    {
      productId: { type: mongoose.Schema.ObjectId,ref:"products", required: true },
      name:{type:String,required:true},
      quantity: { type: Number, required: true },
    }
  ],
  price:{type:Number,required:true},
},
  {timestamps:true}
);

const Order=mongoose.model('Order',OrderSchema);

export default Order;



