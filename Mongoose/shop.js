import connectDb from "./config/db.js";
import orders from "./model/order.js";

connectDb();

const productDetail=async()=>
{
    const result=await orders.aggregate([
        {$unwind:"$items"},
        {
            $lookup:
            {
                from:"products",
                localField:"items.productId",
                foreignField:"_id",
                as:"productdetails"
            }
        },
        {$unwind:"$productdetails"},
        {
            $project:
            {
                customer:1,
                name:"$productdetails.name",
                price:"$productdetails.price",
                
            }
        }

    ])
    console.log(result);

}

productDetail();


const userDetails=async()=>
{
    const result=await orders.aggregate([
         {$unwind:"$items"},
         
         {
            $lookup:
            {
                from:"products",
                localField:"items.productId",
                foreignField:"_id",
                as:"productdetails"

            }

         },
         {$unwind:"$productdetails"},

         {
            $match:{customer:"Senthil"}
         },
         {
            $project:
            { 
                _id:0,
                name: "$productdetails.name",
                price: "$productdetails.price",
                quantity: "$items.quantity",
                total: {
                    $multiply: ["$productdetails.price", "$items.quantity"]
                }

            }
         }
        

    ])
    console.log(result);
}
userDetails();

