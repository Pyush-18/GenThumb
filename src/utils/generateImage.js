import { uploadToCloudinary } from "@/helper/cloudinary";
import { refinePrompt } from "./refinePrompt";
import { fileToBase64 } from "@/helper/fileConversion";
import { resizeImage } from "@/helper/resizeImage";

export async function generateImage(query, image, aspectRatio = "16:9") {
  console.log("User query generate image:", query);
  try {
    if (!query || query.trim() === "") {
      throw new Error("Query is required");
    }

    const refinedPrompt = await refinePrompt(query);
    console.log("Refined Prompt:", refinedPrompt);

    const imageBuffer = await fileToBase64(image);
    const resizedBuffer = await resizeImage(imageBuffer, aspectRatio);
    const imageBase64 = `data:image/png;base64,${resizedBuffer.toString("base64")}`;
    console.log("Image converted to base64");

    const createResponse = await fetch(
      "https://router.huggingface.co/replicate/v1/models/qwen/qwen-image-edit/predictions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          input: {
            image: imageBase64,
            prompt: refinedPrompt || query,
            guidance_scale: 7.5,
            strength: 0.5,
          },
        }),
      }
    );

    const prediction = await createResponse.json();
    console.log("📩 Prediction created:", prediction);

    if (prediction.status === 422 || prediction.error) {
      throw new Error(`API Error: ${prediction.detail || prediction.error}`);
    }

    let finalResult = null;
    while (!finalResult || finalResult.status !== "succeeded") {
      const pollResponse = await fetch(
        `https://router.huggingface.co/replicate/v1/predictions/${prediction.id}`,
        {
          headers: {
            Authorization: `Bearer ${process.env.HF_TOKEN}`,
          },
        }
      );

      finalResult = await pollResponse.json();
      console.log("⏳ Current status:", finalResult.status);

      if (finalResult.status === "failed") {
        throw new Error("❌ Prediction failed");
      }

      if (finalResult.status !== "succeeded") {
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }
    }

    const imageUrl = finalResult.output?.[0];
    if (!imageUrl) {
      throw new Error("No image URL returned from Replicate");
    }
    console.log("✅ Replicate Image URL:", imageUrl);

    const cloudinaryUrl = await uploadToCloudinary(imageUrl, aspectRatio);
    console.log("✅ Cloudinary Image URL:", cloudinaryUrl);

    return cloudinaryUrl;
  } catch (error) {
    console.error("⚠️ Error generating image:", error.message);
    return null;
  }
}
