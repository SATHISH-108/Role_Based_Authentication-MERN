// //const mongoose= require("mongoose")
import mongoose from "mongoose";
const dbConnection = async () => {
  try {
    if (!process.env.DATABASE_CONNECTION) {
      throw new Error("DATABASE_CONNECTION is not defined in .env");
    }
    const connect = await mongoose.connect(process.env.DATABASE_CONNECTION);
    console.log(
      `Database connected : ${connect.connection.host}, ${connect.connection.name}`
    );
  } catch (error) {
    console.error("DB connection error:", error);
    process.exit(1); // if there is no error process should be exit.
  }
};

export default dbConnection;
