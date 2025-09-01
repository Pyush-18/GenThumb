import React from 'react';

const AboutPage = () => {
  return (
    <div className="dark:bg-[#0b0c0c] text-white min-h-screen p-8 md:p-12 lg:p-16">
      <div className="max-w-4xl mx-auto">
        
        <h1 className="text-4xl md:text-6xl font-extrabold text-lime-400 text-center mb-8">
          About Us
        </h1>
 
        <div className="bg-zinc-900 rounded-3xl p-6 md:p-12 shadow-2xl">
          <div className="prose prose-invert max-w-none">
            
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Welcome to the YouTube Thumbnail Generator 🎨✨
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              A simple yet powerful tool designed to help creators craft eye-catching thumbnails effortlessly. Whether you're making tutorials, vlogs, or gaming videos, our tool makes it quick and easy to create thumbnails that grab attention and boost clicks.
            </p>

            <h3 className="text-xl md:text-2xl font-bold mt-8 mb-4">
              🚀 Key Features
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Generate unique, AI-powered thumbnails in seconds</li>
              <li>Customizable prompts to match your video’s theme</li>
              <li>Download-ready, high-quality images</li>
              <li>Simple and intuitive user interface</li>
            </ul>

            <h3 className="text-xl md:text-2xl font-bold mt-8 mb-4">
              🤝 Powered by AI
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              This project proudly uses an open-source Hugging Face model to generate thumbnails. Hugging Face provides state-of-the-art machine learning models, making it possible to create stunning visuals with just a few words.
            </p>
            <p className="text-gray-300 leading-relaxed italic">
              Special thanks to the Hugging Face community for making these models available to everyone.
            </p>

            <h3 className="text-xl md:text-2xl font-bold mt-8 mb-4">
              💡 Why this project?
            </h3>
            <p className="text-gray-300 leading-relaxed">
              We believe every creator deserves professional-looking thumbnails, even without advanced design skills. With this tool, you can save time and focus more on creating great content.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
