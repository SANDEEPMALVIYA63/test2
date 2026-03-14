import User from "../model/user.model.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asynchHandler.js";

const genrateAccessTokenAndRefreshToken = async (req, res) => {
  try {
    const id = req.user._id;
    const user = await User.findById(id);
    const accessToken = user.genrateAccessToken();
    const refreshToken = user.genrateRefreshToken();

    user.refreshToken = refreshToken;

    await user.save({ validateBeforeSave: false });

    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(500, "somthinf went wrong when genrate a token ");
  }
};

const userRagister = asyncHandler(async (req, res) => {
  const { fullName, email, password } = req.body;

  if ([fullName, email, password].some((field) => field?.trim() == "")) {
    throw new ApiError(400, "all field are requered");
  }

  const existendUser = await User.findOne({ email });
  if (existendUser) {
    throw new ApiError(409, "user is all ready ragister ");
  }

  const user = await User.create({
    fullName,
    email,
    password,
  });

  // if (!user) {
  //   throw new ApiError(400, " something went wrong when user ragister");
  // }

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );
  if (!createdUser) {
    throw new ApiError(500, "somthing went wrong while user ragister ");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, createdUser, "userRagister SuccessFully"));
});

const userLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "email and password  are requered");
  }

  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(400, "user not found ");
  }
  const isPasswordvalid = await user.isPasswordCorrect(password);

  if (!isPasswordvalid) {
    throw new ApiError(400, "password does not match");
  }

  const { accessToken, refreshToken } = await genrateAccessTokenAndRefreshToken(
    user._id,
  );
  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );
  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .cookie("refreshToken", refreshToken, options)
    .cookie("accessToken", accessToken, options)
    .send(
      new ApiResponse(
        200,
        { loggedInUser, accessToken, refreshToken },
        "user login successFully",
      ),
    );
});

export { userRagister, userLogin, genrateAccessTokenAndRefreshToken };
