import createError from "http-errors";
import { jwtSecret } from "../secret.js";
import jwt from "jsonwebtoken";
import { errorResponse } from "../controllers/response.controller.js";

const isAuthorized = async (req, res, next) => {
  try {
    // Support multiple header formats: Authorization: Bearer <token>, token: <token>, x-access-token
    const authHeader = req.headers.authorization || req.headers.token || req.headers["x-access-token"];

    if (!authHeader) {
      return errorResponse(res, {
        statusCode: 401,
        message: "Token not found",
      });
    }

    // If header is "Bearer <token>", extract the token part
    let token = authHeader;
    if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    if (!jwtSecret) {
      // Configuration error - secret not set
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

    if (!decode) {
      return errorResponse(res, {
        statusCode: 401,
        message: "Token verification failed",
      });
    }

    req.body.userId = decode.id;
    next();
  } catch (error) {
    // Forward unexpected errors to the global error handler
    next(error);
  }
};

export { isAuthorized };
