import { createUser, fetchAllUser, login, updateUser } from "../service/puserService.js";

export const handleCreateUser=async(req,res)=>
{
    try{
    const result=await createUser(req.body);
    if(!result)
    {
     return res.status(500).json({messgae:"Failed to create User"});
    }
    return res.status(201).json({ message: "User created",result });
    }
    catch(error)
    {
     return res.status(500).json({error:error.message});
    }
} 
export const handleLogin = async (req, res) => {
  try {
    const result = await login(req.body);

    if (!result) {
      return res.status(401).json({ message: "Failed to login user" });
    }

    return res.status(200).json({ message: "Login successful", result });
  } 
  catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const getUser=async(_req,res)=>
{
  try{
    const result=await fetchAllUser();
    if(!result)
    {
      return res.status(204).json({message:"No user Found"})
    }

    return res.status(200).json({message:"List of users",result});
  }
  catch(error)
  {
     return res.status(500).json({error:error.message});
  }
}

export const handleUpdateUser=async(req,res)=>
{
  try{
     const result=await updateUser(req,res);

     if(result.success)
     {
     return  res.status(200).json({message:result.message,User:result.user});
     }
     return res.status(204).json({message:result.message});
  }
  catch(error)
  {
     return res.status(500).json({message:'Internal Server Error'});
  }
}


