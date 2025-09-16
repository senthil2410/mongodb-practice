import express from "express";
import { createUser, getallUser } from "../controller/userController.js";

const router=express.Router();

router.post("/adduser",createUser);
router.get("/alluser",getallUser);

export default router;