import React from 'react'
import { SiFacebook } from "react-icons/si";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='flex items-center justify-between gap-4 py-3 mt-20'>
      <h1 className='font-bold text-2xl'>TXt🪄IMg</h1>
      <p className=''>Copyright © 2025 - All right reserved by ACME Industries Ltd</p>
      <div className='flex gap-3.5'>
        <SiFacebook />
        <FaYoutube />
        <FaTwitter />
      </div>
    </div>
  )
}

export default Footer
