import express from "express"
import {register, login, getme} from '../controllers/authController.js'
// import protact from '../middlewares/authMiddleware.js'
import upload from "../middlewares/uploadMiddleware.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

//create routes

const router = express.Router();

router.post('/register',register)
router.post('/login',login)
router.get('/me',getme)


//upload image and get url
router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
        success: false
      });
    }
    const result = await cloudinary.uploader.upload(req.file.path);
    console.log(result)
    fs.unlinkSync(req.file.path); // delete local file

    res.json({
      imageUrl: result.secure_url,
    });
  } catch (error) {
    console.log("error ocure in multer")
    res.status(500).json({ message: error.message, success: false});
  }
});


export default router;