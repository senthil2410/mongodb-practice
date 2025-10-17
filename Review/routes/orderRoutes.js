import express from "express";
import {  handleLastOrder, handleUserOrderSummary } from "../controller/orderController.js";

const router=express.Router();

router.get("/getuser/summary",handleUserOrderSummary);
router.get("/getlastorder",handleLastOrder);


export default router;

