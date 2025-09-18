import { createUser, fetchAllUser, login } from "../service/puserService.js";

export const handleCreateUser=async(req,res)=>
{
    try{
    const result=await createUser(req.body);
    if(!result)
    {
     res.status(500).json({messgae:"Failed to create User"});
    }
    res.status(201).json({ message: "User created",result });
    }
    catch(error)
    {
      res.status(500).json({error:error.message});
    }
} 

export const handleLogin=async(req,res)=>
{
  try{
    const result=await login(req.body);
    if(!result)
    {
      res.status(401).json({messgae:"Failed to create User"});
    }
    res.status(200).json({message:"Login sucessful",result});
  }
  catch(error)
  {
      res.status(500).json({error:error.message});
  }
}

export const getUser=async(_req,res)=>
{
  try{
    const result=await fetchAllUser();
    if(!result)
    {
      res.status(404).json({message:"No user Found"})
    }

   res.status(200).json({message:"List of users",result});
  }
  catch(error)
  {
     res.status(500).json({error:error.message});
  }
}


