import mongoose from "mongoose";


const userSchema=new mongoose.Schema(
    {
        email:{type:String,required:true,unique:true},
        password:{type:String,required:true}
    }
);

const User = mongoose.model('User', userSchema);

const connectDb = async () => {
    try 
    {
        await mongoose.connect('mongodb+srv://senthil:kumar123@cluster0.chgvx7p.mongodb.net/products');
        console.log("MongoDB Connected");

      const createUser=async()=>
     {
        const insertUser=await User.insertOne(
            {
                email:"kumar@gmail.com",
                password:"Kumar@123"
            }
        )
       console.log(insertUser);
     }

       const updateUser=async()=>
       {
          const newUser=await User.updateOne(
            {email:"kumar@gmail.com"},
            {$set:{password:"Kumar@1223"}},
        );

            console.log(newUser);
       }

       updateUser();
         
    } 
    catch (err)
    {
        console.log('MongoDB connection failed:', err);
    }
};
connectDb();


export default connectDb;
