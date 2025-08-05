import jwt from "jsonwebtoken";
import User from "../model/UserSchema.js";

const authCheck = async (req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  } else {
    try {
      const token = req.headers.authorization.split(" ")[1];
      if (!token) {
        console.log("Authorization failed!");
      } else {
        const decodeToken = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decodeToken, "token");
        const validUser = await User.findOne({
          _id: decodeToken.userId,
          role: decodeToken.role,
        });
        if (!validUser) {
          console.log("invalid cardentials!");
        } else {
          req.userDetails = {
            userId: decodeToken.userId,
            role: decodeToken.role,
          };
          next();
        }
      }
    } catch (error) {
      console.log("authentication failed");
    }
  }
};

export default authCheck;
