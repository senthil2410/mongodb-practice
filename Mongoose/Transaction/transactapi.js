import mongoose from "mongoose";
import connectDb from "../config/db.js";
import deposit from "./deposit.js";
import receive from "./receive.js";

connectDb();



const transferCash=async(amount)=>
{
    const session= await mongoose.startSession();

    try{
        session.startTransaction();
        const giver=await deposit.findOne({name:"Senthil"}).session(session);
        const receiver=await receive.findOne({name:"Kumar"}).session(session);

    if (!giver || !receiver) 
    {
      throw new Error('User not found');
    }

    if (giver.balance < amount) 
    {
      throw new Error('Insufficien balance');
    }
    
    giver.balance -= amount;
    receiver.balance += amount;

    await giver.save({ session });
    await receiver.save({ session });

    await session.commitTransaction();

    console.log("Amount is transferred sucessfully");
    }
    catch(error)
    {
      console.error("Internal server error",error);
    }

}

transferCash(560);

