import jwt from "jsonwebtoken";
import User from "../model/user.model.js";
import asyncHandler from "../utils/asynchHandler.js";
import ApiError from "../utils/apiError.js";

const verifyJWT = asyncHandler(async (req, _, next) => {
  try {
    const token =
      req.cookies?.accessToken ||
      req.header("authorization")?.replace("bearer ", "");

    if (!token) {
      throw new ApiError(401, "unautherizaton user and tokenn was not found ");
    }

    const decodeToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    const user = await User.findById(decodeToken._id).select(
      "-password -refreshtoken",
    );

    if (!user) {
      throw new ApiError(404, "user not found");
    }

    req.user = user;
    next();
  } catch (error) {
    throw new ApiError(500, error?.message || "invalid accessToken ");
  }
});

export default verifyJWT;
