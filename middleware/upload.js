// middleware/upload.js
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure uploads folder exists
const uploadPath = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath); // files will be stored in /uploads
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname); // file extension (.jpg, .png, etc.)
    const name = path.basename(file.originalname, ext); // file name without extension
    cb(null, `${Date.now()}-${name}${ext}`);
  },
});

// File filter (optional) to restrict formats
const fileFilter = (req, file, cb) => {
  if (
    file.mimetype.startsWith("image/") ||
    file.mimetype.startsWith("video/")
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only images and videos are allowed"), false);
  }
};

const upload = multer({ storage, fileFilter });

module.exports = upload;
