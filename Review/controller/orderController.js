import { getLastOrder, getUserOrderSummary } from "../service/orderService.js";


export const handleUserOrderSummary=async(_req,res)=>
{
 try
 {
  const result=await getUserOrderSummary();
  
  if(!result.success)
  {
    return res.status(204).json({message:result.message});
  }

  res.status(200).json({output:result.data});
  
 }
 catch(err)
 {
    res.status(500).json({error:err});
 }
  
}


export const handleLastOrder=async(_req,res)=>
{
    try{
        const result=await getLastOrder();

        if(!result.success)
        {
            return res.status(404).json({message: result.message});
        }
        res.status(200).json({output:result.data});
    }
    catch(err)
    {
        res.status(500).json({error:err});
    }
}

