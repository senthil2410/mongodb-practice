import User from "../model/users.js";

export const addUser=async({name,email})=>
{
    const existingUser=await User.findOne({email});

    if(existingUser)
    {
        throw new Error("Email already exists");
    }

    const user = new User({ name, email });
    return await user.save();
}

export const allUsers = async () => 
{
  try 
  {
    return await User.find();
  } 
  catch (error) 
  {
    throw error; 
  }
}