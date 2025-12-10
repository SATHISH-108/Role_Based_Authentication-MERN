import express from "express";

const doctorRegister = async (request, response) => {
  try {
    const { name, email, password } = request.body;
  } catch (error) {
    console.log(error);
  }
};
const doctorLogin = async (request, response) => {
  try {
    const { email, password } = request.body;
  } catch (error) {
    console.log(error);
  }
};
export { doctorRegister, doctorLogin };
