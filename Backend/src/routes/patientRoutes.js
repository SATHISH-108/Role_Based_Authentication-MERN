//const express = require("express");
//or
import express from "express";
// import { userRegister, userLogin } from "../controllers/patientController.js";
import { Protected, AuthorizationRoles } from "../middleware/auth.js";
const patientRouter = express.Router();
//All (Patient, Doctor, & Admin) can access this route
patientRouter.get(
  "/",
  Protected,
  AuthorizationRoles("Patient", "Doctor", "Admin"),
  (request, response) => {
    // console.log("request_patientRoutes", request);
    response.json({
      message: `Welcome Patient Dashboard , role: ${request.user.role},  id:${request.user.id}`,
    });
  }
);
// patientRouter.post("/register", patientRegister);
// patientRouter.post("/login", patientLogin);
export default patientRouter;
