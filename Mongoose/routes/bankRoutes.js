import express from "express";
import {
  createAccount,
  deleteById,
  getAccountById,
  updateBalance,
  updateById,
  updateByNumber,
} from "../controller/bankController.js";

const router = express.Router();

router.post("/addaccount", createAccount);
router.get("/account/:id", getAccountById);
router.put("/updatebyid/:id", updateById);
router.put("/updatebynumber",updateByNumber);
router.delete('/deletebyid/:id',deleteById);
router.put('/updatebalance',updateBalance);

export default router;