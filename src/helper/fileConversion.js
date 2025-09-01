export async function fileToBase64(file) {
  if (!file) {
    throw new Error("Input image is required for image-to-image editing");
  }
  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    return buffer
  } catch (error) {
    throw new Error(`Failed to convert file to base64: ${error.message}`);
  }
}
