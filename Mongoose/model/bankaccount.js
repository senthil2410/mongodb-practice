import mongoose from "mongoose";


const bankAccountSchema = new mongoose.Schema({
  accountNumber: {
    type: String,
    required: true,
    unique: true,
  },
  balance: {
    type: Number,
    required: true,
    default: 0,
  },


  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  accountType:{
    type: String,
    required:true
  },
  bankName:{
    type: String,
    required:true
  }
});

const BankAccount=mongoose.model("BankAccount",bankAccountSchema);

export default BankAccount;

