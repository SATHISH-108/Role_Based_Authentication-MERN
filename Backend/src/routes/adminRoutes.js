import express from "express";
import { AuthorizationRoles, Protected } from "../middleware/auth.js";
const adminRouter = express.Router();
//Only admin can access this router
adminRouter.get(
  "/",
  Protected,
  AuthorizationRoles("Admin"),
  (request, response) => {
    // console.log("request_adminRoute", request);
    response.json({
      message: `Welcome Admin Dashboard , role: ${request.user.role},  id:${request.user.id}`,
    });
  }
);

export default adminRouter;
