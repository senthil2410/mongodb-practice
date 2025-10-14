import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true ,unique:true},
  price: { type: Number, required: true },
  category:{type:String,required:true},
  stock:{type:Number,required:true},
  inActive:{type:Boolean ,default:true,required:true},
  adminId:{type:mongoose.Schema.ObjectId,ref:"user",required:true}
});

const products = mongoose.model("product", ProductSchema);

export default products;

