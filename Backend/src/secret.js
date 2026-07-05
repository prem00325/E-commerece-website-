import dotenv from "dotenv";
dotenv.config();

const serverPort = process.env.PORT ;

const atlasURI = process.env.MONGO_URL;

const cloudnaryApiKey = process.env.CLOUDINARY_API_KEY 
const cloudnarySecret =process.env.CLOUDINARY_SECRET_KRY 
const cloudnaryName = process.env.CLOUDINARY_NAME || 'dsnltffnt';

const jwtSecret = process.env.JWT_SECRET 

const adminEmail = process.env.ADMIN_EMAIL 
const adminPassword = process.env.ADMIN_PASSWORD

export {
  serverPort,
  atlasURI,
  cloudnaryApiKey,
  cloudnarySecret,
  cloudnaryName,
  jwtSecret,
  adminEmail,
  adminPassword,
};
