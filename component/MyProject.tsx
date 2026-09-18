"use client";

import ProjectCard from "./projectCard";

export default function MyProject() {
  const projects = [
    {
      id: 1,
      title: "BookNest Market Place ",
      image: "/booknext.webp",
      github: "https://book-nest-frontend-v2-main.vercel.app",
      
      tech: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
      category: "Full Stack",
    },
    {
      id: 2,
      title: "Training Management System",
      
      image: "/training.webp",
      github: "https://github.com/meymu/Training-Managment-System",
      
      tech: ["Next.js", "Tailwind","nodejs"],
      category: "Full Stack",
    },
    {
      id: 3,
      title: "Event Management System",
      image: "/eventMgmt.webp",
      github: "https://github.com/meymu/event-managment-system",
    
      tech: ["NextJs", "nodeJs", "tailwind"],
      category: "full stack",
    },
  ];

  return (
<section className="py-16 px-6 bg-[#fff3f0] dark:bg-[#0B1220] text-gray-900  ">   
     <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-6xl font-bold font-sans-serif text-center mb-8">
          <span className="bg-gradient-to-r
    from-pink-900 via-yellow-500 to-green-900
    dark:from-pink-500 dark:via-purple-500 dark:to-yellow-500
    bg-clip-text text-transparent">
            Featured Project
          </span>
        </h1>
          <p className="text-gray-900 dark:text-gray-100 mt-4 max-w-2xl mx-auto">
            Selected projects that highlight my expertise in building
            scalable and visually engaging web applications.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <a
            href="https://github.com/meymu"
            target="_blank"
            className="px-6 py-3 bg-green-900 dark:bg-black text-white rounded-full font-medium hover:opacity-80 transition"
          >
            View All Projects →
          </a>
        </div>

      </div>
    </section>
  );
}