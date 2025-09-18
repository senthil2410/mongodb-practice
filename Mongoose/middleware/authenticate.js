import jwt from "jsonwebtoken"
import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

const SECRET_KEY=process.env.SECRET_KEY;

const authentication=(req,res,next)=>
{

   const authHeader = req.headers['authorization'];
    if(!authHeader) 
    {
        return res.status(401).json({ message: 'No token provided' });
    }
    const token=authHeader.split(' ')[1];
    try{
        const decoded=jwt.verify(token,SECRET_KEY);
        req.user=decoded;
        next();
    }
    catch(err)
    {
        res.status(401).json({ message: 'Invalid token' });
    }

}
export default authentication;