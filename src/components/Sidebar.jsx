'use client'

import { Home, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useEffect, useState } from "react";

function Sidebar() {
  const {theme, setTheme} = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  },[])

  if(!mounted){
    return null
  }
  return (
    <div className="w-16 flex flex-col py-6 bg-white shadow-xl rounded-r-3xl m-4 dark:bg-[#0b0c0c]">
      <div className="flex flex-col items-center space-y-8 ">
        <div onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="cursor-pointer w-10 h-10 rounded-full flex items-center justify-center p-1 hover:bg-zinc-200 bg-gray-100  dark:bg-[#0b0c0c] dark:hover:bg-zinc-800 dark:text-gray-200">
          {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
        </div>
        <Link href='/' className="cursor-pointer p-2 rounded-lg bg-lime-500 text-white shadow-lg">
          <Home size={22} />
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;
