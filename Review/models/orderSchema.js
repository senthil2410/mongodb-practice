import mongoose from "mongoose";

const orderSchema=new mongoose.Schema({
    
    productId:{type:mongoose.Schema.ObjectId,required:true},
    userId: { type: mongoose.Schema.ObjectId, required: true },
    orderCount:{type:Number,required:true},
    date:{type:Date,required:true}
})

const Order=new mongoose.model("Order",orderSchema);

export default Order;