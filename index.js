const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
mongoose.connect(process.env.DB);


const root = process.cwd();
console.log(root)
const cors = require("cors");
const express = require("express");
const multer = require("multer");
const path = require("path");
const { v4: uniqueId } = require("uuid");

const app = express();
app.use(cors())

const store = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const newArr = file.originalname.split(".");
    const ext = newArr.pop();
    const name = `${uniqueId()}.${ext}`;
    cb(null, name);
  },
});

const upload = multer({
  storage: store,
  limits: {
    fileSize: 200 * 1000 * 1000,
  },
});

const { imageUpload } = require("./controller/user.controller");
const { singup, login } = require("./controller/user2.controller");

// Static Path
// app.use("/uploads", express.static("uploads"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("view"));

const getPath = (filename) => {
  return path.join(root, "view", "app", filename);
};

app.get("/", (req, res) => {
  res.sendFile(getPath("singup.html"))
})
app.get("/login", (req, res) => {
  res.sendFile(getPath("login.html"))
})
app.get("/file", (req, res) => {
  res.sendFile(getPath("file.html"))
})

// Route
app.post("/file", upload.single("file"), imageUpload);
app.post("/user", singup);
app.post("/login", login);


app.listen(process.env.PORT, () => {
  console.log("Server Running");
});