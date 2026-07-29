"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-[#FFF3F0] backdrop-blur-md shadow-sm z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">

        {/* Logo */}
        <Image
          src="/rewdi.png"
          alt="Logo"
          width={100}
          height={60}
          className="rounded-full object-cover"
        />

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-black transition relative group">
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all group-hover:w-full"></span>
          </Link>

          <Link href="/about" className="hover:text-black transition relative group">
            About
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all group-hover:w-full"></span>
          </Link>

          <Link href="/project" className="hover:text-black transition relative group">
            Projects
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all group-hover:w-full"></span>
          </Link>

          <Link href="/Testimonials" className="hover:text-black transition relative group">
            Testimonials
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all group-hover:w-full"></span>
          </Link>

          <Link href="/contact" className="hover:text-black transition relative group">
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all group-hover:w-full"></span>
          </Link>
          
          <a
            href="/Rewda_Ahmed_CV (2).pdf"
            target="_blank"
            
            className="ml-4 flex items-center gap-2 px-5 py-2 bg-black text-white rounded-full text-sm hover:opacity-80 transition"
          >
            <Download size={16} />
            Resume
          </a>
          {/* toggleButton */}
       <ThemeToggle />
        </div>

        {/* Hamburger Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-400 shadow-lg  border-t">
          <div className="flex flex-col items-start  gap-6 p-6">

            <Link href="/" onClick={() => setIsOpen(false)}  className="border-b border-gray-200  w-full ">
              Home
            </Link>

            <Link href="/about" onClick={() => setIsOpen(false)}  className="border-b border-gray-200 w-full ">
              About
            </Link>

            <Link href="/project" onClick={() => setIsOpen(false)}  className="border-b border-gray-200 w-full ">
              Projects
            </Link>

            <Link href="/Testimonials" onClick={() => setIsOpen(false)}  className="border-b border-gray-200 w-full ">
              Testimonials
            </Link>

            <Link href="/contact" onClick={() => setIsOpen(false)}  className="border-b border-gray-200 w-full ">
              Contact
            </Link>


            <a
              href="/resume.pdf"
              target="_blank"
              className="flex items-center gap-2 px-5 py-2 bg-black text-white rounded-full"
            >
              <Download size={16} />
              Resume
            </a>
          {/* Theme Toggle */}
  <ThemeToggle />
          </div>
        </div>
      )}
    </nav>
  );
}