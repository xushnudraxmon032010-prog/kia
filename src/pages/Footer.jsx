import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { BiLogoTelegram } from "react-icons/bi";
import { FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
  <div className="w-full h-52 bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white flex flex-col items-center justify-center">
  <h1 className="text-4xl font-bold tracking-wider text-blue-500">
    KIA
  </h1>
  <div className="flex gap-6 text-2xl mt-5 mr-15 ">
    <div className="hover:text-blue-500 cursor-pointer duration-300 ml-10">
      <FaFacebookF />
    </div>
    <div className="hover:text-pink-500 cursor-pointer duration-300 ml-10 ">
      <FaInstagram />
    </div>
    <div className="hover:text-red-500 cursor-pointer duration-300 ml-10 ">
      <FaYoutube />
    </div>
    <div className="hover:text-sky-500 cursor-pointer duration-300 ml-10 ">
      <BiLogoTelegram />
    </div>
    <div className="hover:text-blue-400 cursor-pointer duration-300 ml-10 ">
      <FaTwitter />
    </div>
  </div>
  <div className="w-[90%] h-[2px] bg-blue-800 rounded-full mt-6"></div>
  <p className="text-gray-400 text-sm mt-5">
    2024 Kia Uzbekistan. Barcha huquqlar himoyalangan.
  </p>
 </div>
  )
}

export default Footer
