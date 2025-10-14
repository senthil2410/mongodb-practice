import express from "express";
import connectDb from "./config/db.js";
import User from "./model/user.js";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import bankRoutes from "./routes/bankRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import puserRoutes from "./routes/puserRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import jwt from "jsonwebtoken";
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT;
const SECRET_KEY = process.env.SECRET_KEY;

connectDb();

app.post("/signup", async (req, res) => {
  const { email, password, confirmpassword } = req.body;

  try {
    if (!email || !password || !confirmpassword) {
      return res.status(400).json({ message: "Invalid credientails" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }
    if (confirmpassword !== password) {
      return res.status(400).json({ error: "password do not match" });
    }

    const user = new User({ email, password });

    await user.save();
    console.log("User registered successfully", email);
    res.status(201).json({ message: "User Registered Successfully" });
  } catch (error) {
    console.error("Server error", error);
    res.status(500).send("Internal server error");
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Invalid credientails" });
    }

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(401).json({ message: "User not found" });
    }

    if (existingUser.password !== password) {
      return res.status(401).json({ message: "Incorrect password" });
    }
    const token = jwt.sign({ email: existingUser.email }, SECRET_KEY, {
      expiresIn: "1h",
    });
    console.log("LOgin sucessful and token is", token);
    return res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    console.error("Server error", error);
    res.status(500).send("Internal server error");
  }
});

app.use("/puser", puserRoutes);
app.use("/bank", bankRoutes);
app.use("/user", userRoutes);
app.use("/product", productRoutes);
app.use("/order", orderRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Route not Found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
