"use client";

import {
  BotMessageSquareIcon,
  GalleryThumbnails,
  Plus,
  RectangleHorizontal,
  RectangleVertical,
  Send,
  X,
} from "lucide-react";
import Sidebar from "./Sidebar";
import { useRef, useState } from "react";
import ChatMessages from "./ChatMessages";
import axios from "axios";
import toast from "react-hot-toast";

function ChatUI() {
  const imgRef = useRef(null);
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [currentFile, setCurrentFile] = useState(null);
  const [userPrompt, setUserPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const handleGeneration = async (e) => {
    e.preventDefault();
    if (!userPrompt && !currentFile) {
      toast.error("Please enter a prompt and upload an image.");
      return;
    }
    setMessages((prevMessages) => [
      ...prevMessages,
      { sender: "user", type: "text", content: userPrompt },
    ]);
    const formData = new FormData();
    formData.append("image", currentFile);
    formData.append("query", userPrompt);
    formData.append("aspectRatio", aspectRatio);
    try {
      const response = await axios.post("/api/imagen", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.data.success) {
        const imageUrl = response.data.results;
        if (!imageUrl) {
          setMessages((prevMessages) => [
            ...prevMessages,
            {
              sender: "ai",
              type: "text",
              content: "Error: No image generated.",
            },
          ]);
        }
        setMessages((prevMessages) => [
          ...prevMessages,
          { sender: "ai", type: "image", imageUrl: imageUrl },
        ]);
      }
    } catch (error) {
      console.log(error);
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          sender: "ai",
          type: "text",
          content: "Error: Failed to generate image. Please try again.",
        },
      ]);
      toast.error(error.response.data.error);
    }

    setUserPrompt("");
  };
  const handleFile = (e) => {
    e.preventDefault();
    const file = e.target.files[0];
    if (!file) {
      return;
    }
    setCurrentFile(file);
  };
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-950 dark:text-gray-200 transition-colors duration-300">
      <Sidebar />
      <div className="flex-1 flex flex-col p-8">
        {messages.length > 0 ? (
          <div className="max-h-[calc(100vh-100px)] overflow-y-scroll custom-scrollbar flex-1">
            <ChatMessages messages={messages} />
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center space-y-8">
            <div className="relative w-40 h-40">
              <div className="absolute inset-0">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 160 160"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="80"
                    cy="80"
                    r="80"
                    fill="url(#paint0_radial_164_11)"
                  />
                  <defs>
                    <radialGradient
                      id="paint0_radial_164_11"
                      cx="0"
                      cy="0"
                      r="1"
                      gradientUnits="userSpaceOnUse"
                      gradientTransform="translate(80) scale(160)"
                    >
                      <stop stopColor="#F9004B" />
                      <stop offset="0.5" stopColor="#A3469C" />
                      <stop offset="1" stopColor="#4141FF" />
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              <div className="absolute inset-0 z-10 flex items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-full opacity-20 filter blur-3xl"></div>
              </div>
            </div>
            <div className="text-center">
              <h1 className="text-4xl font-semibold text-gray-900 dark:text-gray-100">
                Hi there,{" "}
                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-lime-500">
                  Piyush
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mt-2 dark:text-gray-400">
                Ready to power up your ideas?
              </p>
              <span className="mt-4 inline-block rounded-full bg-yellow-400/20 text-yellow-300 px-3 py-1 text-sm font-medium">
                Beta Version
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mt-12">
              <div className="relative flex flex-col items-center p-6 bg-white border border-gray-200 rounded-3xl shadow-sm dark:bg-zinc-900 dark:border-zinc-900">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-800/20 dark:text-purple-400">
                  <GalleryThumbnails size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mt-4 dark:text-gray-100">
                  Generate YouTube Thumbnails
                </h3>
                <p className="text-sm text-gray-500 mt-1 dark:text-gray-400">
                  AI-powered, high-impact thumbnails that boost clicks.
                </p>
                <span className="mt-4 inline-block rounded-full absolute top-2 right-2 bg-lime-400/20 text-lime-300 px-3 py-1 text-sm font-medium">
                  Available
                </span>
              </div>
              <div className="flex flex-col items-center p-6 relative bg-white border border-gray-200 rounded-3xl shadow-sm dark:bg-zinc-900 dark:border-zinc-900">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-100 text-green-600 dark:bg-green-800/20 dark:text-green-400">
                  <BotMessageSquareIcon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mt-4 dark:text-gray-100">
                  Ask AI Assistant
                </h3>
                <p className="text-sm text-gray-500 mt-1 dark:text-gray-400">
                  Get insights, automate work, brainstorm ideas.
                </p>
                <span className="mt-4 inline-block rounded-full absolute top-2 right-2 bg-red-400/20 text-red-300 px-3 py-1 text-sm font-medium">
                  Coming soon
                </span>
              </div>
            </div>
          </div>
        )}

        <div
          className={`w-full ${
            currentFile && "pt-29 duration-200 transition-all"
          } flex items-center p-4 bg-white border border-gray-200 rounded-3xl shadow-sm mt-8 relative dark:bg-zinc-900 dark:border-zinc-800`}
        >
          {currentFile && (
            <div
              key={currentFile.name}
              className="absolute top-2 left-5 w-[100px] h-[100px] rounded-2xl shadow-lg mr-4 overflow-hidden"
            >
              <img
                src={URL.createObjectURL(currentFile)}
                alt={currentFile.name}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute top-2 right-2 w-5 h-5 hover:bg-zinc-300 duration-200 transition-all bg-zinc-200 text-black rounded-full flex items-center justify-center cursor-pointer"
                onClick={() => setCurrentFile(null)}
              >
                <X size={16} />
              </div>
            </div>
          )}
          <form
            onSubmit={handleGeneration}
            className="flex-grow flex items-center space-x-2"
          >
            <button
              type="button"
              onClick={() => imgRef.current.click()}
              className="p-2 text-gray-400 hover:text-lime-500 dark:text-gray-500 dark:hover:text-lime-400 cursor-pointer"
            >
              <Plus size={24} />
            </button>
            <input
              ref={imgRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
            <input
              type="text"
              placeholder="Ask anything"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              className="flex-grow text-gray-800 focus:outline-none bg-transparent dark:text-gray-200"
            />
          </form>
          <div className="flex items-center space-x-2">
            <div className="flex gap-2">
              <button
                onClick={() => setAspectRatio("16:9")}
                className={`p-2 border rounded-md transition-colors duration-200 
                ${
                  aspectRatio === "16:9"
                    ? "bg-lime-500 text-white border-lime-500 shadow-md"
                    : "bg-white text-zinc-900 border-zinc-300 dark:bg-zinc-900 dark:text-gray-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <RectangleHorizontal size={22} />
                <span className="sr-only">16:9 (Landscape)</span>
              </button>
              <button
                onClick={() => setAspectRatio("9:16")}
                className={`p-2 border rounded-md transition-colors duration-200 
                ${
                  aspectRatio === "9:16"
                    ? "bg-lime-500 text-white border-lime-500 shadow-md"
                    : "bg-white text-zinc-900 border-zinc-300 dark:bg-zinc-900 dark:text-gray-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <RectangleVertical size={22} />
                <span className="sr-only">9:16 (Portrait)</span>
              </button>
            </div>
            <button
              type="submit"
              className="p-2 text-white bg-lime-500 rounded-xl hover:bg-lime-600 transition-colors"
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatUI;
