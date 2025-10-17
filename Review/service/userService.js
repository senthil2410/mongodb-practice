import User from "../models/userModel.js"

export const getInActiveUsers=async()=>
{
    
    try{
     const result = await User.aggregate([
    {
        $lookup: {
        from: "orders",
        localField: "_id",
        foreignField: "userId",
        as: "orderDetails"
        }
    },
   
    {
        $match: {
        $expr:{$eq:[{$size:"$orderDetails"},0]}
        }
    },
    {
        $project: {
        _id: 0,
        name: 1,
        email: 1
        }
    }
    ]);


    if(!result.length)
    {
        return {success:false,message:"All User have placede the order"};
    }
    return {success:true,data:result}
   }
   catch(err)
   {
     throw new Error(`Error while fetching users ${err}`);
   }

   
}