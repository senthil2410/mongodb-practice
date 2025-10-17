import { getInActiveUsers } from "../service/userService.js"


export const handleInactiveUser=async(_req,res)=>
{
    try 
    {
        const result=await getInActiveUsers();
        if(!result.success)
        {
            res.status(204).json({message:result.message});
        }
        return res.status(200).json({user:result.data});
    }
    catch(err)
    {
        res.status(500).json({error:err.message});
    }
      
}