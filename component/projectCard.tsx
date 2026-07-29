"use client";

import Image from "next/image";

interface ProjectCardProps {
  title: string;
  image: string;
  github: string;
  live?: string;
  tech: string[];
  category: string;
}

export default function ProjectCard({
  title,
 
  image,
  github,
  live,
  tech,
  category,
}: ProjectCardProps) {
  return (
    <div className="bg-green-800 dark:bg-gray-600 rounded-2xl shadow-xl overflow-hidden group hover:-translate-y-2 transition duration-300">

      {/* Image */}
      <div className="relative w-full h-42">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover  group-hover:scale-110 transition duration-500"
        />

        {/* Category Tag */}
        <span className="absolute top-4 left-4 bg-green-800 dark:bg-gray-200 text-white text-xs px-3 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 space-y-2">

        <h3 className="text-xl font-bold text-gray-100">
          {title}
        </h3>

       

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 pt-2">
          {tech.map((item, index) => (
            <span
              key={index}
              className="text-xs bg-gray-200 px-3 py-1 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">

          <a
            href={github}
            target="_blank"
            className="px-4 py-2 text-sm font-medium border border-black rounded-full bg-gray-100 hover:bg-black hover:text-white transition"
          >
            GitHub
          </a>

          {live && (
            <a
              href={live}
              target="_blank"
              className="px-4 py-2 text-sm font-medium bg-black text-white rounded-full hover:opacity-80 transition"
            >
              Live Demo
            </a>
          )}

        </div>
      </div>
    </div>
  );
}