const UserModel = require("../model/user.model");

const getType = (type) => {
  // const ext = type.split("/").slice(0, 1).toString();
  const ext = type.split("/").shift();
  return ext;
};

const imageUpload = async (req, res) => {
  try {

    const file = req.file;
    console.log (file)
    const payload = {
      path: file.destination + file.filename,
      filename: file.filename,
      type: getType(file.mimetype),
      size: file.size,
    };

    const fileData = await UserModel.create(payload);

    res.status(200).json({ message: fileData });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  imageUpload,
};
