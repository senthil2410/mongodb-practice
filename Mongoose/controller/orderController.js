import { deleteOrderById, findOrderByDate, getCustomerWithMostOrders, getProductsByOrderCount, placeOrder } from "../service/orderService.js";


export const handlePlaceOrder=async(req,res)=>
{
    try{
    const id=req.user.id;
    const items=req.body.items;
    const result=await placeOrder({id,items});
    if(!result)
    {
       res.status(404).json({message:"Order not placed"});
    }
    console.log("Order placed Sucessfully",result);
    return result;
    }
    catch(error){
         res.status(500).json({error:error.message});
    }
}

export const handleFindOrderByDate=async(req,res)=>
{
    try{
        const result=await findOrderByDate(req.body);
        if(!result)
        {
            res.status(404).json({message:"No orders with in the range"});
        }
        console.log("Total numbers of orders in the range",result);
        return result;
       
    }
    catch(error)
    {
         res.status(500).json({error:error.message});
    }
}

export const handleGetProductsByOrderCount=async(_req,res)=>
{
    try {
        const result=await getProductsByOrderCount();
        if(!result){
          res.status(404).json({error:"No order placed yet"});
        }
        console.log("Maximum order product",result);   
    }
    catch (error) 
    {
        res.status(500).json({error:error.message});
    }
}


export const  handlegetCustomerWithMostOrders=async(req,res)=>
{
    try{
        const result=await getCustomerWithMostOrders();
        if(!result)
        {
            res.status(404).json({error:"No Customer has ordered"});
        }
        console.log("Maximum order by customer",result);
    }
    catch (error)  {
        res.status(500).json({error:error.message});
    }
}

export const handleDeleteOrder = async (req, res) => {

  const { orderId } = req.params;

  try {
    const result = await deleteOrderById(orderId);

    if (!result.success) 
    {
      return res.status(404).json({ error: result.message });
    }

    res.status(200).json({ message: result});
  } 
  catch (error) {
    res.status(500).json({ error: error.message });
  }
};









