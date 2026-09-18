"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Contacts from "./contact/page";
import Testimonials from "./Testimonials/page";
import MyProject from "@/component/MyProject";
import About from "./about/page";
import Footer from "@/component/footer";
import Stats from "@/component/experiances";
import Skill from "@/component/Skill";
import Link from "next/link"
export default function Home() {

   const text = "Hi, I'm a Full Stack Developer";
  const [displayedText, setDisplayedText] = useState("");
useEffect(() => {
  let index = 0;
  let isDeleting = false;
  let pause = false;

  const interval = setInterval(() => {
    if (!isDeleting && !pause) {
      setDisplayedText(text.slice(0, index + 1));
      index++;

      if (index === text.length) {
        pause = true;
        setTimeout(() => (pause = false), 1000); // pause 1s
        isDeleting = true;
      }
    } else if (!pause) {
      setDisplayedText(text.slice(0, index - 1));
      index--;

      if (index === 0) {
        isDeleting = false;
      }
    }
  }, 80);

  return () => clearInterval(interval);
}, [text]);
  
  return (
    <div className="w-full min-h-screen bg-white dark:bg-gradient-to-br from-gray-800 via-purple to-gray-800 font-sans text-white">
//#ECF39E,#C9ADA7
      {/* HERO SECTION */}
     <section className="min-h-screen bg-[#fff3f0] dark:bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 flex items-center justify-center px-6 py-10 text-center">

  <div className="max-w-3xl w-full flex flex-col items-center space-y-8">

    {/* IMAGE */}
    <div className="relative">

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 blur-6xl opacity-100 dark:bg-gradient-to-r from-pink-400 via-purple-400 to-yellow-400 dark:blur-2xl dark:opacity-50"></div>

      <img
        src="/new web photo.jpg"
        alt="Rewda Ahmed"
        className="relative w-40 h-40 sm:w-52 sm:h-52 object-cover rounded-full border-4 border-white shadow-2xl"
      />

    </div>

    {/* TEXT */}
    <div className="space-y-5">

      <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
<span
  className="
    bg-gradient-to-r
    from-pink-500 via-yellow-500 to-green-500
    dark:from-pink-500 dark:via-purple-500 dark:to-yellow-500
    bg-clip-text
    text-transparent
  "
>          Rewda Ahmed
        </span>
      </h1>
<p className="text-sm uppercase tracking-widest text-pink-600 font-semibold">
      {displayedText}
      <span className="animate-pulse">|</span>
    </p>
      <p className="text-base sm:text-lg text-gray-400">
        I build modern, responsive, and scalable web applications using
        React, Next.js, and Node.js. Passionate about crafting clean UI
        and delivering real-world solutions.
      </p>

    </div>

    {/* BUTTONS */}
    <div className="flex flex-col sm:flex-row gap-4 pt-4">

{/* //bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-500 [#b5838d]*/}
      <Link 
      href="/contact"
      className="px-8 py-3 rounded-full bg-green-800 dark:bg-[#9c6644] text-white font-medium hover:scale-105 transition duration-300 shadow-lg">
        Contact Me
      </Link>

      <Link
  href="/project"
  className="inline-block px-8 py-3 rounded-full border-2 border-orange-500 dark:border-purple-600 text-pink-600 dark:text-purple-600 font-medium hover:bg-orange-500 dark:hover:bg-purple-600 hover:text-white transition duration-300"
>
  View Projects
</Link>

    </div>

  </div>

</section>
      {/* ABOUT */}
      <section className=" py-5">
        <About />
      </section>
{/* SKILL */}
<section className="py-5">
        <Skill />
      </section>

{/*Experiance*/}
      <section className="py-5">
        <Stats />
      </section>
      {/* PROJECTS */}
      <section className="py-5 ">
        <MyProject />
      </section>

      {/* TESTIMONIALS */}
      <section className="py-5 ">
        <Testimonials />
      </section>

      {/* CONTACT */}
      <section className="py-5 ">
        <Contacts />
      </section>
  <section className="max-w-9xl  mt-12 mb-0">
        <Footer /> 

    </section>
      </div>
  );
}