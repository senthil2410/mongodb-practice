import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect('mongodb://adminUser:adminPassword@localhost:27017/shop?authSource=admin');
        console.log("MongoDB Connected");
    } catch (err) {
        console.log('MongoDB connection failed:', err);
       
    }
};

export default connectDb;
