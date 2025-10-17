import express from "express"
import dotenv from "dotenv";
import path from "path";
import cors from "cors";
import orderRoutes from "./routes/orderRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import connectDb from "./config/db.js";
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

const PORT=process.env.PORT;
const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

connectDb();

app.use("/api/order",orderRoutes);
app.use("/api/user",userRoutes);


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error:"Something went wrong"});
});


app.listen(PORT,()=>
{
    console.log(`Server is listening on ${PORT}`);
})


