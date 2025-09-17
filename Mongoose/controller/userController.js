
import { addUser, allUsers, getUserById } from "../service/userService.js"

export const createUser = async (req, res) => {
  try 
  {
    const user = await addUser(req.body);
    res.status(201).json({ message: "User created", user });
  } 
  catch (err) 
  {
    res.status(500).json({ error: err.message});
  }
};


export const getallUser=async(req,res)=>
{
    try{
        const users = await allUsers();
        res.status(200).json(users);
    }
   catch (err) 
   {
    res.status(500).json({ error: err.message});
   }


}

export const getUserId=async(req,res)=>
{
   try
   {
     const user=await getUserById(req.params.id);
     if(!user)
     {
      console.log("User not Found");
      return res.status(404).json({error:"User not Found"});
     }
     return res.status(200).json({message:"User Found",user})
   }
   catch(err)
   {
      res.status(500).json({ error: err.message});
   }
}
