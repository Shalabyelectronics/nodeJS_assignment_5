import { Router } from "express";
import {
  getUserByPK,
  searchUserByEmail,
  signup,
  upsertUser,
} from "./user.service.js";

const userRouter = Router();

userRouter.post("/signup", signup);
userRouter.put("/:id", upsertUser);
userRouter.get("/by-email", searchUserByEmail);
userRouter.get("/:id", getUserByPK);

export default userRouter;
