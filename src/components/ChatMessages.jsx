'use client'

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";

// const messages = [
//   {
//     sender: "user",
//     type: "text",
//     content: "Create a modern AI chatbot interface with clean design",
//   },
//   {
//     sender: "ai",
//     type: "image",
//     imageUrl: "/ai.png",
//   },
//   {
//     sender: "user",
//     type: "text",
//     content: "Create a modern AI chatbot interface with clean design",
//   },
//   {
//     sender: "ai",
//     type: "image",
//     imageUrl: "/ai.png",
//   },
// ];



const ChatMessages = ({messages}) => {
  const messagesEndRef = useRef(null);


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const downloadImage = (imageUrl) => {
  const link = document.createElement("a");
  link.href = imageUrl;
  link.download = `Genthumb-${new Date().toISOString().split('T')[0]}.png`;
  link.click();
}

  return (
    <div className="p-4 space-y-4">
      {messages.map((message, index) => (
        <div
          key={index}
          className={`flex items-start gap-3 mb-4 transition-all duration-300 ${
            message.sender === "user" ? "justify-end" : "justify-start"
          }`}
        >
          {message.sender !== "user" && (
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-purple-500 shadow-md">
              <img
                src="https://avatar.iran.liara.run/public/boy"
                alt={message.sender}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div
            className={`max-w-[70%] p-4 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-[1.02] ${
              message.sender === "user"
                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-br-none"
                : " text-gray-100 rounded-bl-none"
            }`}
          >
            {message.type === "image" ? (
              <div className="relative">
                <Image
                  src={message.imageUrl}
                  alt="AI-generated image"
                  width={400}
                  height={400}
                  className="rounded-xl max-w-full h-auto"
                  unoptimized
                />
                <div className="bg-gray-300 inline-block p-2 rounded-lg text-black absolute bottom-2 right-2 hover:bg-gray-400 duration-200 transition-all cursor-pointer" onClick={() => downloadImage(message.imageUrl)}>
                  <ArrowDownToLine size={20} />
                </div>
              </div>
            ) : (
              message.content
            )}
          </div>
          {message.sender === "user" && (
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-blue-500 shadow-md">
              <img
                src="https://avatar.iran.liara.run/public/boy"
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      ))}

      {messages[messages.length - 1]?.sender === "user" && (
        <div className="bg-gray-700/50 rounded-xl px-4 py-2 w-fit ml-12 animate-pulse flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-100"></div>
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-200"></div>
          <span>Generating Image...</span>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatMessages;
