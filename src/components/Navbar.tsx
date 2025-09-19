import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex justify-between items-center gap-10 p-5 bg-gray-200 font-bold text-lg'>
        <h1> Abdul Rehman </h1>
        <Link href={"/"}>Home</Link>
        <Link href={"/about"}>About</Link>
        <Link href={"/services"}>Services</Link>
        <Link href={"/contact"}>Contact</Link>
    </div>
  )
}

export default Navbar