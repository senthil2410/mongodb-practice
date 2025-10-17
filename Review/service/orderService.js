import Order from "../models/orderSchema.js"


export const getUserOrderSummary=async()=>
{

   try{
    const result=await Order.aggregate([
        {
            $group:{
                _id:{
                    userId:"$userId",
                    productId:"$productId"
                },
                totalOrders:{$sum:"$orderCount"}
            }
        },
        {
            $addFields:{
                userIdObj:{
                     $toObjectId:"$_id.userId"
                }
               
            }
        },
        {$match:{totalOrders:{$gt:5}}},

        {$lookup:{
            from:"users",
            localField:"userIdObj",
            foreignField:"_id",
            as:"userDetails"
        }},
        {$unwind:"$userDetails"},
        {$project:{
            _id:0,
            username:"$userDetails.name"
        }}
   
    ])

    if(!result||result.length===0)
    {
        return{success:false,message:'No User Found'}
    }

    return {success:true,data:result}
   }
   catch(err)
   {
     console.log("There is an error ",err);
     throw new Error(`There is an error ${err}`);
   }

}

export  const getLastOrder=async()=>
{
   try{
    const result=  await Order.aggregate([
      {
        $group: {
          _id: "$userId",
          lastOrder: { $max: "$date" }
        }
      },

     {  
        $addFields: {
      userIdObj: { $toObjectId: "$_id" }  }
     },
      {
        $lookup: {
          from: "users",
          localField: "userIdObj",
          foreignField: "_id",
          as: "userDetails"
        }
      },
      { $unwind: "$userDetails" },
      {
        $project: {
          _id: 0,
          userId: "$_id",
          username: "$userDetails.name",
          lastOrder: 1
        }
      }
    ]);

    if(!result||result.length===0)
    {
        return{success:false,message:'No Order Found'}
    }
    return {success:true,data:result}
   }
   catch(err)
   {
      console.error("There is an Error while fetching last order details",err);
      throw new Error(`There is an error ${err}`);

   }

}