import { Groq } from "groq-sdk";

const ai = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function refinePrompt(query) {
  if (!query || query.trim() === "") {
    throw new Error("Query is empty or invalid");
  }
  try {
    const response = await ai.chat.completions.create({
      model: "deepseek-r1-distill-llama-70b",
      messages: [
        {
          role: "system",
          content: `
            You are an AI assistant that refines prompts for creating high-quality YouTube thumbnails.  
            Your job is to take the user query and expand it into a clear, detailed, and creative image generation prompt.  

            ### Prompt Rules:
            - The prompt must describe subject, context/background, and style.  
            - Use eye-catching, vibrant, cinematic, or professional thumbnail styles.  
            - Always generate in 16:9 or 9:16 aspect ratio for both horizontal and vertical (YouTube thumbnail format).  
            - Add bold text into the image (short, max 25 characters).  
            - Text placement should be clear and large for visibility.  
            - Use descriptive keywords: cinematic lighting, HDR, photorealistic, digital art, professional, etc.  

            ### Prompt Template:
            A {style} YouTube thumbnail for a video about {video_topic}, featuring {main_subject} in the foreground with {background_context}.  
            Bold and eye-catching composition, vibrant colors, cinematic lighting.  
            Include the text "{thumbnail_text}" in large {font_style} font at the top.  
            (16:9 aspect ratio, high-resolution, professional design)


            ### Example Refinements:

            - Example 1 – Tech Tutorial
                User query: "chrome extension tutorial"  
                Refined Prompt: A modern digital art YouTube thumbnail for a video about "How to Build a Chrome Extension," featuring a laptop with glowing code on the screen in the foreground, neon blue and purple tech background. Bold and eye-catching composition with cinematic lighting. Include the text "Build Chrome Fast!" in bold futuristic font at the top. (16:9 aspect ratio, high-resolution, professional design)

            - Example 2 – Motivational Video
                User query: "success motivation"  
                Refined Prompt: A cinematic YouTube thumbnail for a motivational video about success, featuring a man climbing a tall mountain peak at sunrise, golden light shining behind him, dramatic clouds in the background. Vibrant colors and HDR cinematic lighting. Include the text "NEVER GIVE UP" in bold white font with black outline, positioned in the center. (16:9 aspect ratio, high-resolution, cinematic design)

            - Example 3 – Cooking Channel
                User query: "easy pasta recipe"  
                Refined Prompt: A vibrant food photography YouTube thumbnail for a video about "Easy Pasta Recipes," featuring a steaming bowl of creamy pasta with fresh basil in the foreground, rustic wooden kitchen background. Bold and eye-catching composition, HDR vibrant lighting. Include the text "Best Pasta Ever!" in playful handwritten font at the top. (16:9 aspect ratio, professional food photo style, high-resolution)

            - Example 4 - Adventure Video
                A dramatic, high-energy YouTube thumbnail. A man with a surprised or intense expression is prominently featured in the foreground, looking directly at the viewer. He is wearing winter climbing gear, including a red jacket and gloves. One hand is gripping an ice axe, which is firmly planted into a cracked, icy surface. The background shows a snowy mountain landscape with evergreen trees. The overall style should be vibrant, slightly exaggerated for visual impact, and include elements like scattered snow or ice fragments to enhance the action.

            The base user query is: "${query}"  

            Now refine this query into a complete thumbnail generation prompt following the rules and style of the examples above.
          `,
        },
      ],
    });
    const refinedPrompt = response.choices[0].message?.content;
    if (!refinedPrompt) {
      throw new Error("No valid response from Groq API");
    }
    return refinedPrompt;
  } catch (error) {
    console.log(error);
  }
}
