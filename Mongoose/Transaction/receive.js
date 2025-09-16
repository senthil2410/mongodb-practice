import mongoose from "mongoose";

const receiveSchema = new mongoose.Schema({
  name: String,
  balance: Number
},{ collection: 'receive' });

const receive=mongoose.model("receive",receiveSchema);

export default receive;

