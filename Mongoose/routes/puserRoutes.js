import express from "express";
import {
  getUser,
  handleCreateUser,
  handleLogin,
  handleUpdateUser,
 
} from "../controller/puserController.js";
import authentication from "../middleware/authenticate.js";
import authorize from "../middleware/authorization.js";

const router = express.Router();

router.post("/register", handleCreateUser);
router.post("/login", handleLogin);
router.get("/getuserdetails", authentication, authorize("admin"), getUser);
router.put("/updateUser/:id",authentication,authorize("admin"),handleUpdateUser);

export default router;
