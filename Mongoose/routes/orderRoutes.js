import express from "express";
import authentication from "../middleware/authenticate.js";
import { handleDeleteOrder, handleFindOrderByDate, handlegetCustomerWithMostOrders, handleGetProductsByOrderCount, handlePlaceOrder } from "../controller/orderController.js";
import authorize from "../middleware/authorization.js";

const router=express.Router();

router.post("/placeorder",authentication,handlePlaceOrder);
router.get("/orderrange",authentication,handleFindOrderByDate);
router.get("/mostselled",authentication,authorize('admin'),handleGetProductsByOrderCount);
router.get("/mostordered",authentication,authorize('admin'), handlegetCustomerWithMostOrders);
router.delete("/deleteorder/:orderId",authentication,authorize('admin'),handleDeleteOrder);



export default router;
