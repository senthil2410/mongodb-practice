import User from "../model/user.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

const SECRET_KEY=process.env.SECRET_KEY;

export const createUser=async({email,name,password,confirmpassword,role})=>
{
    if(!email||!name||!password||!role)
    {
        return new Error("Invalid credientails");
    }
    try
    {
       const existingUser=await User.findOne({email});
       if(existingUser)
       {
        throw new Error ("User already exists");
       }
       if(confirmpassword!==password)
       {
         throw new Error("password do not match");
       }

       const hashedPassword = await bcrypt.hash(password, 10);

       const user=new User({name,email,password:hashedPassword,role});

       await user.save();

       console.log("User registered successfully", email);
       
       return {user};

    }
    catch(error)
    {
        console.error('Error ', error);
        throw error
    }
}

export const login=async({email,password})=>
{
    if(!email||!password)
    {
        return new Error("Invalid credientails");
    }
    try
    {
       const existingUser=await User.findOne({email});
        if (existingUser && await bcrypt.compare(password, existingUser.password))
        {
             const token = jwt.sign(
                { email: existingUser.email,role:existingUser.role,id:existingUser.id }, 
                SECRET_KEY,
                { expiresIn: '1h' });

            return {token,email}     
        }
        else
        {
            throw new Error("User Not Found");
        }
       
    }
    catch(error)
    {
        console.error('Error ', error);
        throw error
    }
    
}

export const fetchAllUser=async()=>
{
    try{
        const users=await User.find();
        return {users};
    }
    catch(error)
    {
        console.error('Error ', error);
        throw error
    }
}

