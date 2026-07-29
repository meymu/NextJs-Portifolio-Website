"use client";
import { Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#FFF3F0] dark:bg-[#0B1220] text-gray-700 dark:text-gray-300  pt-10 pb-6 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="grid md:grid-cols-3 gap-10 border-b border-gray-800 pb-8">

          {/* Brand */}
          <div className="pr-10">
            <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300">
              Rewda Ahmed
            </h2>
            <p className="mt-4 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              Full Stack Developer passionate about building modern,
              scalable, and user-friendly web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-700 dark:text-gray-300 font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className=" hover:text-gray-300 transition">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-gray-300 transition">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-gray-300 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* 🔥 Animated Social Icons */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Connect With Me
            </h3>

            <div className="flex gap-6">

              {/* GitHub */}
              <a
                href="https://github.com/meymu"
                target="_blank"
                className="group relative p-3 rounded-full bg-green-900 dark:bg-gray-900 hover:bg-white transition duration-300"
              >
                <FaGithub
                  size={22}
                  className="text-gray-400 group-hover:text-black transition duration-300 group-hover:scale-110"
                />
                <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 blur-md transition"></span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/rewda-ahmed-9532892b2/"
                target="_blank"
                className="group relative p-3 rounded-full bg-green-900 dark:bg-gray-900 hover:bg-white transition duration-300"
              >
                <FaLinkedin
                  size={22}
                  className="text-gray-400 group-hover:text-black transition duration-300 group-hover:scale-110"
                />
                <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 blur-md transition"></span>
              </a>

              {/* Telegram */}
              <a
                href="https://t.me/Rewdetulanwar12"
                target="_blank"
                className="group relative p-3 rounded-full bg-green-900 dark:bg-gray-900 hover:bg-white transition duration-300"
              >
                <Send
                  size={22}
                  className="text-gray-400 group-hover:text-black transition duration-300 group-hover:scale-110"
                />
                <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 blur-md transition"></span>
              </a>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="text-center text-sm text-gray-500 mt-8">
          © {new Date().getFullYear()} Rewda Ahmed. All rights reserved.
        </div>

      </div>
    </footer>
  );
}