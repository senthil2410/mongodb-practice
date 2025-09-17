import express from "express";
import { createUser, getallUser, getUserId } from "../controller/userController.js";

const router=express.Router();

router.post("/adduser",createUser);
router.get("/alluser",getallUser);
router.get("/user/:id",getUserId);

export default router;