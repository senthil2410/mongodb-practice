import User from "../model/users.js";

export const addUser=async({name,email})=>
{
  try{

    const existingUser=await User.findOne({email});

    if(existingUser)
    {
        throw new Error("Email already exists");
    }

    const user = new User({ name, email });
    return await user.save();
  }
  catch(error)
  {
    console.log("Error while CREATING users",error);
    throw error;
  }
}

export const allUsers = async () => 
{
  try 
  {
    return await User.find();
  } 
  catch (error) 
  {
    console.log("error while fetching users",error);
    throw error
  }
}

export const getUserById=async(id)=>
{
  try
  {
  const user=await User.findById(id);

  return user;
  }
  catch(error)
  {
    console.error('Error :', error);
    throw error;
  }
}