import mongoose from "mongoose";

const depositSchema = new mongoose.Schema({
  name: String,
  balance: Number
} ,
  { collection: 'deposit' });

const deposit=mongoose.model("deposit",depositSchema);

export default deposit;

