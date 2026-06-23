
const jwt = require("jsonwebtoken");
const path = require("path");
const usermodel2 = require("../model/user2.model");
const bcrypt = require("bcrypt");

const singup = async (req, res) => {
  try {
    const body = req.body;
    console.log(body);
   const user= await usermodel2.create(body);
   console.log(user)
    // res.status(200).json({ message: "User created successfully", user });
        res.status(200).json({ message: "User created successfully", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// const login = async (req, res) => {
//   try {
//     const body = req.body;
//     console.log(body);
//     const { email, password } = req.body;
   
//     const user = await usermodel2.findOne({ email: email });
   

//     if (!user) return res.status(404).json({ message: "User not found !" });

//     res.status(200).json({ message:"User login success"});
//   } catch (err) {
//     res.status(401).json({ messsage: "User not found !" });
//   }
// };
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel2.findOne({ email: email });
    console.log(user);

    if (!user) return res.status(404).json({ message: "User not found !" });

    const payload = {
      fullname: user.fullname,
      mobile: user.mobile,
      email: user.email,
      password: user.password,
    };

    const token = await jwt.sign(payload, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });

    res.status(200).json({ message: token });
  } catch (err) {
    res.status(401).json({ messsage: "User not found !" });
  }
};

module.exports = {
  singup,
  login,
};
