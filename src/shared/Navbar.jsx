import React from 'react'
import { FaCarSide } from "react-icons/fa";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton,} from "@clerk/clerk-react";


const Navbar = () => {
  return (
    <div>
            <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/5 border-b border-white/10">
              <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
                
                <div className="flex items-center gap-3 cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-2xl">
                    <FaCarSide />
                  </div>
                  <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    KIA
                  </h1>
                </div>
      
                <div className=" text-white hidden md:flex items-center gap-10 font-medium">
                  {["Bosh sahifa", "Modellar", "Kia haqida", "Aloqa"].map((item) => (
                    <a
                      key={item}
                      href="/"
                      className="relative group"
                    >
                      {item}
                      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  ))}
                </div>
      
                <div className="flex items-center gap-4">
                  <SignedOut>
                    <SignInButton mode="modal">
                      <button className="px-5 py-2 text-white rounded-xl border border-white/20 hover:bg-white hover:text-black transition-all duration-300">
                        Sign In
                      </button>
                    </SignInButton>
      
                    <SignUpButton mode="modal">
                      <button className="px-5 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-500/30">
                        Sign Up
                      </button>
                    </SignUpButton>
                  </SignedOut>
      
                  <SignedIn>
                    <UserButton
                      appearance={{
                        elements: {
                          avatarBox: "w-12 h-12",
                        },
                      }}
                    />
                  </SignedIn>
                </div>
              </div>
            </nav>
      
    </div>
  )
}

export default Navbar
