import express from "express";
import { usersRegister, usersLogin } from "../controllers/usersController.js";
const usersRouter = express.Router();

usersRouter.post("/register", usersRegister);
usersRouter.post("/login", usersLogin);

export default usersRouter;
