import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/users');
        console.log("MongoDB Connected");
    } catch (err) {
        console.log('MongoDB connection failed:', err);
       
    }
};

export default connectDb;
