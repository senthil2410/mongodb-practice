import express from "express";
import {
  getUser,
  handleCreateUser,
  handleLogin,
} from "../controller/puserController.js";
import authentication from "../middleware/authenticate.js";
import authorize from "../middleware/authorization.js";

const router = express.Router();

router.post("/register", handleCreateUser);
router.post("/login", handleLogin);
router.get("/getuserdetails", authentication, authorize("admin"), getUser);

export default router;
