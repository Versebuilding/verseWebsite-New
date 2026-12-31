'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiMenu, FiX } from 'react-icons/fi'

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false)
  const toggleNav = () => setNavOpen(!navOpen)

  return (
    <>

      <nav className="absolute top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-3 bg-black/30">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image 
            src="/images/logo - The verse.png"
            alt="Logo of the Verse"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 object-contain"
          />
          <Link href="/">The Verse</Link>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex gap-20 items-center ">
          <Link href="/citizen-science" className='relative px-2 py-1 group text-white hover:drop-shadow-[0_0_8px_rgba(127,90,240,0.7)] transition duration-300'> Citizen Science
              <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-white via-[#7F5AF0] to-gray-700 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link href="/games" className='relative px-2 py-1 group text-white hover:drop-shadow-[0_0_8px_rgba(127,90,240,0.7)] transition duration-300'>Games & Digital Experiences
              <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-white via-[#7F5AF0] to-gray-700 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/our-team" className='relative px-2 py-1 group text-white hover:drop-shadow-[0_0_8px_rgba(127,90,240,0.7)] transition duration-300'>Our Team
              <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-white via-[#7F5AF0] to-gray-700 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/about-us" className='relative px-2 py-1 group text-white hover:drop-shadow-[0_0_8px_rgba(127,90,240,0.7)] transition duration-300'>About Us
              <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-white via-[#7F5AF0] to-gray-700 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/contact-us" className='relative px-2 py-1 group text-white hover:drop-shadow-[0_0_8px_rgba(127,90,240,0.7)] transition duration-300'>Contact Us
              <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-white via-[#7F5AF0] to-gray-700 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        {/* Desktop CTA */}
          <Link href='/comingSoon'>
        <button className="hidden md:block bg-gradient-to-r from-[#7F5AF0] to-[#9F7AEA] rounded-xl w-24 h-8">
          Support
        </button>
          </Link>

        {/* Mobile icon */}
<div className="md:hidden text-3xl cursor-pointer z-[60]" onClick={toggleNav}>
          {navOpen ? <FiX /> : <FiMenu />}
        </div>
      </nav>

      {/* Mobile menu */}
     {navOpen ? (
  <>
    <div
      key="backdrop"
      className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
      onClick={toggleNav}
    />
    <div className="absolute top-16 left-0 w-full text-white flex flex-col items-center gap-6 py-8 bg-black/70 z-50 ">
      <Link href="/citizen-science" onClick={toggleNav}> Citizen Science </Link>
      <Link href="/games" onClick={toggleNav}>Games & Digital Experiences</Link>
      <Link href="/our-team" onClick={toggleNav}>Our Team</Link>
      <Link href="/about-us" onClick={toggleNav}>About Us</Link>
      <Link href="/contact-us" onClick={toggleNav}>Contact Us</Link>
      <button
        className="bg-gradient-to-r from-[#7F5AF0] to-[#9F7AEA] rounded-xl w-24 h-8 mt-4"
        onClick={toggleNav}
      >
        Support
      </button>
    </div>
  </>
) : null}

    </>
  )
}

export default Navbar
