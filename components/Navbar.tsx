import Image from 'next/image'
import React from 'react'
import { IoBagCheck } from "react-icons/io5";
export default function Navbar() {
    
  return (
    <nav className='p-3 w-full bg-gradient-to-r from-teal-400 to-blue-500
     flex justify-between items-center sticky top-0'>
<Image src={'/icon.png'} height={200} width={200} alt='icon' className='h-12 w-16' />
<IoBagCheck className='text-3xl text-green-400 cursor-pointer' />
    </nav>
  )
}
