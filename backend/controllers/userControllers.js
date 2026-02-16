const generateToken = require("../config/generateToken");
const User = require("../models/userModel");
const asyncHandler = require("express-async-handler");
const { signinSchema, signupSchema } = require("../validation/validation");
const uploadToCloudinary = require("../utils/uploadToCloudinary");
const registerUser = asyncHandler(async (req, res) => {
  const validateData = signupSchema.safeParse(req.body);

if (!validateData.success) {
  return res.status(400).json({
    success: false,
    errors: validateData.error.issues.map((err) => ({
      field: err.path[0],
      message: err.message,
    })),
  });
}
  const { name, email, password } = validateData.data;

  const userExists = await User.findOne({ email });
  

    if (userExists) {
    res.status(409);
    throw new Error("User already exists");
  }

  let picUrl;

  if (req.file) {
    const uploaded = await uploadToCloudinary(req.file.buffer);
    picUrl = uploaded.secure_url;
  }

  const user = await User.create({
    name,
    email,
    password,
    pic: picUrl,
  });

  if (user) {
    res.status(201).json({
      data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      pic: user.pic,
      token: generateToken(user._id),
    },
    });
  } else {
    res.status(400);
    throw new Error("Failed to Create the User");
  }
});
const authUser = asyncHandler(async (req, res) => {
  const parsedData = signinSchema.safeParse(req.body);

  if (!parsedData.success) {
    return res.status(400).json({
      success: false,
      errors: parsedData.error.issues.map((err) => ({
        field: err.path[0],
        message: err.message,
      })),
    });
  }

  const { email, password } = parsedData.data;

  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  res.status(200).json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      pic: user.pic,
      token: generateToken(user._id),
    },
  });
});

const allUsers = asyncHandler(async (req, res) => {
  const keyword = req.query.search? {
    $or: [{name: {$regex: req.query.search, $options: "i"}},
      {email: {$regex: req.query.search, $options: "i"}},
    ],
  }: {};

  const users = await User.find(keyword).find({_id: { $ne : req.user._id}});

  res.send(users)
});

module.exports = { registerUser,authUser, allUsers };
