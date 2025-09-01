const sharp = require("sharp");

export async function resizeImage(buffer, aspectRatio) {
  const [width, height] =
    aspectRatio === "16:9" ? [1280, 720] : [720, 1280]; 
  return await sharp(buffer).resize(width, height, {
      fit: "cover", 
      position: "center",
    })
    .toBuffer();
}