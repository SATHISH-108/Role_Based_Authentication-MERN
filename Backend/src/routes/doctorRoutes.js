import express from "express";
import { AuthorizationRoles, Protected } from "../middleware/auth.js";
const doctorRouter = express.Router();

//Both admin & doctor can access this route
doctorRouter.get(
  "/",
  Protected,
  AuthorizationRoles("Doctor", "Admin"),
  (request, response) => {
    // console.log("request_doctorRouter", request);
    response.json({
      message: `Welcome Doctor Dashboard , role: ${request.user.role},  id:${request.user.id}`,
    });
  }
);
export default doctorRouter;
