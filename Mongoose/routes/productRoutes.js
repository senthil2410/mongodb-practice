import express from "express";
import authentication from "../middleware/authenticate.js";
import authorize from "../middleware/authorization.js";
import {
  handleAddProduct,
  handleDeleteProductById,
  handleDiscount,
  handleFilterByName,
  handleFilterByPrice,
  handleFilterProduct,
  handleFilterProductByPriceandCategory,
  handleGetAllProduct,
  handleUpdateProductById,
  handleUpdateProductByStatus,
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
router.get("/filterbyname/:category/:searchTerm", handleFilterByName);
router.get("/filterbyprice", handleFilterByPrice);
router.post(
  "/discountprice",
  authentication,
  authorize("admin"),
  handleDiscount
);
router.put("/updatebystatus", authentication, handleUpdateProductByStatus);

router.delete("/deleteproduct/:id",authentication,handleDeleteProductById);

router.get("/filterproducts",handleFilterProduct);

export default router;
