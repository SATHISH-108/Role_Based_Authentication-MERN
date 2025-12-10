// const express= require("express");
// const dotenv= require("dotenv").config()
import express from "express";
import dotenv from "dotenv/config"; //  // loads .env automatically
import dbConnection from "./src/config/dbConnection.js";
import patientRouter from "./src/routes/patientRoutes.js";
import doctorRouter from "./src/routes/doctorRoutes.js";
import adminRouter from "./src/routes/adminRoutes.js";
import usersRouter from "./src/routes/usersRoutes.js";
import cors from "cors";
//calling database connection
dbConnection();
//app config
const app = express();
const PORT = process.env.PORT || 7002;
//middlewares => apply for all routes
app.use(express.json()); // helps to access request.body (input value)
app.use(cors()); // allows you to connect frontend to backend

//api endpoints (test route)
app.get("/", (request, response) => {
  response.send("API Working");
});
app.get("/company", (request, response) => {
  response.send("Company route is working");
});
//Routes
app.use("/api/users", usersRouter);
app.use("/api/users/patient", patientRouter);
app.use("/api/users/doctor", doctorRouter);
app.use("/api/users/admin", adminRouter);

//Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
