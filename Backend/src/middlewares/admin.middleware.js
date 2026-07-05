import createError from "http-errors";
import { adminEmail, adminPassword, jwtSecret } from "../secret.js";
import jwt from "jsonwebtoken";
import { errorResponse } from "../controllers/response.controller.js";

const isAdmin = async (req, res, next) => {
  try {
    // Support Authorization: Bearer <token> as well as token and x-access-token headers
    const authHeader = req.headers.authorization || req.headers.token || req.headers["x-access-token"];
    if (!authHeader) {
      return errorResponse(res, {
        statusCode: 401,
        message: "Token not found",
      });
    }

    let token = authHeader;
    if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    if (!jwtSecret) {
      return errorResponse(res, {
        statusCode: 500,
        message: "Server misconfiguration: JWT secret not set",
      });
    }

    let decode;
    try {
      decode = jwt.verify(token, jwtSecret);
    } catch (err) {
      return errorResponse(res, {
        statusCode: 401,
        message: "Invalid or expired token",
      });
    }

    if (decode !== adminEmail + adminPassword) {
      return errorResponse(res, {
        statusCode: 403,
        message: "Unauthorized: admin credentials required",
      });
    }

    next();
  } catch (error) {
    next(error);
  }
};

export { isAdmin };
