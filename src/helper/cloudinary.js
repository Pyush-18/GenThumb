import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadToCloudinary(imageUrl, aspectRatio) {
  try {
    const response = await cloudinary.uploader.upload(imageUrl, {
      folder: "yt thumbnail generator",
      format: "png",
      transformation: [
        {
          width: aspectRatio === "16:9" ? 1280 : 720,
          height: aspectRatio === "16:9" ? 720 : 1280,
          crop: "fill",
          gravity: "center",
        },
      ],
    });
    return response.secure_url;
  } catch (error) {
    throw new Error(`Failed to upload image to Cloudinary: ${error.message}`);
  }
}
