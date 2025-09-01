'use client'

import Link from 'next/link';
import React from 'react';
import { useRouter } from 'next/navigation';


function Home() {
    const router = useRouter()
  return (
    <div className="dark:bg-[#0b0c0c] dark:text-white min-h-screen relative overflow-hidden font-sans">

      <div className="absolute inset-0 z-0">
        <div className="absolute -left-16 -top-16 w-32 h-32 bg-lime-400 transform rotate-45"></div>
        <div className="absolute -right-16 -bottom-16 w-32 h-32 bg-lime-400 transform rotate-45"></div>
      </div>

      <div className="relative z-10 p-6 md:p-12 lg:p-16 max-w-7xl mx-auto">
        
       
        <header className="flex justify-between items-center mb-16 lg:mb-24">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold">GenThumb</span>
          </div>
          <nav className="hidden md:flex space-x-8 lg:space-x-12 text-sm font-medium">
            <Link href="/" className="hover:text-lime-400 transition-colors">Home</Link>
            <Link href="/gen-thumb" className="hover:text-lime-400 transition-colors">GenThumbnail</Link>
            <Link href="/about" className="hover:text-lime-400 transition-colors">About Us</Link>
          </nav>
        </header>

        <main className="text-center">
          <div className="relative inline-block mb-10">
            <div className="relative w-full max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold lg:leading-18 md:leading-16 leading-12">
                Instantly Create Thumbnails That Get Clicks, Drive Views and Engagement
              </h1>
              
              <div className="absolute top-1/4 right-1/4 translate-x-1/2 -translate-y-1/2 rotate-12 bg-lime-400 text-black px-3 py-1 text-xs md:text-sm rounded-full font-bold hidden lg:block">AI-Powered</div> 
            </div>

            <div className="mt-16" onClick={() => router.push('/gen-thumb')}>
              <button className="px-8 py-3 rounded-full bg-lime-400 text-black font-semibold text-lg transition-transform transform hover:scale-105">
                Start Generation 
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
