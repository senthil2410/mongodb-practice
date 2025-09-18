import express from "express";
import authentication from "../middleware/authenticate.js";
import authorize from "../middleware/authorization.js";
import {
  handleAddProduct,
  handleFilterByName,
  handleFilterProductByPriceandCategory,
  handleGetAllProduct,
  handleUpdateProductById,
} from "../controller/productController.js";

const router = express.Router();

router.post(
  "/addproduct",
  authentication,
  authorize("admin"),
  handleAddProduct
);
router.put(
  "/updateproduct/:id",
  authentication,
  authorize("admin"),
  handleUpdateProductById
);
router.get("/allproducts", handleGetAllProduct);
router.get("/filterproduct", handleFilterProductByPriceandCategory);
router.get("/filterbyname/:category/:searchTerm",handleFilterByName);


export default router;
