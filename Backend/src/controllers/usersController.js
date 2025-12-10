import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import UserModel from "../models/userModel.js";
const usersRegister = async (request, response) => {
  try {
    const { username, email, password, role } = request.body;
    if (!username || !email || !password || !role) {
      return response
        .status(400)
        .json({ success: false, message: "All Fields Are Required" });
    }
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return response.json({ success: false, message: "Email Already Taken" });
    }
    //hashedPassword
    //here password-> raw password, 10-> salt

    const hashedPassword = await bcrypt.hash(password, 10);
    const users = await UserModel.create({
      username,
      email,
      password: hashedPassword,
      role,
    });
    // const newUser = new UserModel({
    //   username,
    //   email,
    //   password: hashedPassword,
    //   role,
    // });
    // await newUser.save();
    console.log("users_usersRegister", users);
    // console.log("newUser_usersRegister", newUser);
    response.status(201).json({
      success: true,
      users,
      message: `${role} Registered Successfully`,
    });
  } catch (error) {
    //server error
    response.status(500).json({ message: "Something Went Wrong" });
  }
};
const usersLogin = async (request, response) => {
  try {
    const { email, password, role } = request.body;
    const existingUser = await UserModel.findOne({ email, role });
    if (!existingUser) {
      return response.status(404).json({
        success: false,
        message: "User Not Found / Email & Role Not matched",
        // message: "User does not exist"
      });
    }
    //converting normal password into bcrypt password
    //password=> it if comes from request body like request.body.password
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (isMatch) {
      const userToken = jwt.sign(
        { id: existingUser._id, role: existingUser.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" } // note: "1h" or "1hr" — jwt typically uses "1h"
      );
      //   console.log("userToken", userToken);
      //   console.log("role", request.user.role);
      return response.status(200).json({
        success: true,
        loginUser: existingUser,
        userToken,
        message: `${role} Login Successfully`,
      });
    } else {
      response
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    response
      .status(500)
      .json({ success: false, message: "Something went wrong" });
  }
};
export { usersRegister, usersLogin };
