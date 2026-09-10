

import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET_KEY
});

const uploadImageClodinary = (filePath) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(filePath, { folder: "category" }, (err, result) => {
      if (err) return reject(err);
      // Optional: delete local file after upload
      fs.unlinkSync(filePath);
      resolve(result.secure_url);
    });
  });
};

export default uploadImageClodinary;

