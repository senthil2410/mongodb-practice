import Order from "../model/order.js";
import products from "../model/product.js";

export const placeOrder=async({id,items})=>
{
    if(!id||!Array.isArray(items))
    {
      throw new Error("Should provide the essential fields");
    }
    try{
    const orderItems=[];
    let price=0;
    for(const item of items)
    {
        
        const product=await products.findOne({ name: item.name });
        if(!product)
        {
            throw new Error("Product not exists");
        }
        if(item.quantity>product.stock)
        {
            throw new Error (`Only ${product.stock} ${product.name} exists`);
        }
       orderItems.push(
         {
            productId:product._id,
            name:product.name,
            quantity:item.quantity,
         })
       price=price+item.quantity*product.price;
       product.stock=product.stock-item.quantity;
       if(product.stock===0)
       {
        product.inActive=false;
       }
       await product.save();

    }
    const result=await Order.create({
            customer:id,
            items:orderItems,
            price:Number(price.toFixed(2))
        }
    )
     const populatedResult = await Order.findById(result._id).populate('customer');
     return populatedResult;
    }
   catch(error){
      console.log("Failed to order the product",error);
      throw error
   }
}


export const findOrderByDate=async({startDate,endDate})=>
{
    if(!startDate||!endDate)
    {
        throw new Error("Should provide the essential fields");
    }
    try{
        const result=await Order.find({createdAt:{$gte:startDate,$lte:endDate}});
        if(!result)
        {
            throw new Error("No orders with in the range");
        }
        return result;
    }
    catch(error)
    {
        console.error("Failed to get the orders with in the range");
        throw error;
    }

}


export const getCustomerWithMostOrders = async () =>
 {
  try {
    const result = await Order.aggregate([

      {
        $group: {
          _id: "$customer",           
          totalOrderd: { $sum: 1 },   
        },

      },
      { $sort: { totalOrderd: -1 } },

      { $limit: 1 }, 

      {
        $lookup: {
          from: "users",              
          localField: "_id",
          foreignField: "_id",
          as: "customerDetails",
        },
        
      },
      { $unwind: "$customerDetails" },
      {
        $project: {
          _id: 0,
          customerId: "$_id",
          totalOrders: 1,
          name: "$customerDetails.name",    
          email: "$customerDetails.email",
        },
      },
    ]);

    return result;
  } 
  catch (error) {
    console.error("Error while getting the most ordered customer:", error);
    throw error;
  }
};


export const getProductsByOrderCount=async()=>
{
    try{
    const result=await Order.aggregate([
        {$unwind:"$items"},
        {$group:
            {
                _id:"$items.productId",
                totalOrdered:{$sum:"$items.quantity"},
                name:{$first:"$items.name"}
            }
        },
        {$sort:{totalOrdered:-1}},
        {$limit:1}
    ])
    return result;
   }
   catch(error)
   {
     console.error("There is an error while getting the max ordered Product");
     throw error

   }
    
}


export const deleteOrderById =async (orderId) => {
try {
    const result = await Order.deleteOne({ _id: orderId });
    if (result.deletedCount === 0) 
    {
        throw new Error("No order deleted");
    }
    return result;
 }
 catch(err)
 {

     console.error("There is an error while deleting the the order ");
     throw err
 }

}
