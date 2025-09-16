import express from "express";
import { createAccount, getAccountById } from "../controller/bankController.js";


const router=express.Router();


router.post("/addaccount",createAccount);
router.get("/account/:id",getAccountById);



export default router;