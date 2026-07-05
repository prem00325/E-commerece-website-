import createError from "http-errors";
import jwt from "jsonwebtoken";
import { jwtSecret } from "../secret.js";

const createToken = (id) => {
  try {
    if (!jwtSecret) throw new Error("JWT secret not configured");
    const token = jwt.sign({ id }, jwtSecret, { expiresIn: "7d" });
    return token;
  } catch (error) {
    throw createError(400, `Token creation failed: ${error.message}`);
  }
};

const verifyToken = (token) => {
  try {
    if (!jwtSecret) throw new Error("JWT secret not configured");
    const decode = jwt.verify(token, jwtSecret);
    return decode;
  } catch (error) {
    throw createError(401, `Token verification failed: ${error.message}`);
  }
};

export { createToken, verifyToken };
