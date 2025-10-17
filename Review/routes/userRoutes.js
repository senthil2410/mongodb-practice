import express from "express";
import { handleInactiveUser } from "../controller/userController.js";

const router=express.Router();

router.get("/getuser/noorder",handleInactiveUser);


export default router;

