import Image from "next/image";

export default function About() {
  

  return (
<section className=" min-h-screen w-full flex items-center justify-center bg-[#fff3f0] dark:bg-[#0B1220] text-white">
    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-50"></div>

      <div className=" max-w-6xl mx-auto">

        {/* Title */}
        <h1 className="text-3xl sm:text-6xl font-bold font-sans-serif text-center mb-12">
          <span className="bg-gradient-to-r
    from-pink-900 via-yellow-500 to-green-900
    dark:from-pink-500 dark:via-purple-500 dark:to-yellow-500
    bg-clip-text text-transparent">
            About Me
          </span>
        </h1>

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* Image */}
          <div className="relative flex justify-center">

  {/* Glow Background */}
  <div className="absolute w-72 sm:w-80 md:w-96 h-72 sm:h-80 md:h-96 
                  bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-500 
                  rounded-full blur-3xl opacity-30 dark:opacity-40 
                  animate-pulse">
  </div>

  {/* Floating Image */}
  <Image
    src="/new web photo.jpg"
    alt="Rewda Ahmed"
    width={400}
    height={400}
    priority
    className="relative rounded-2xl w-72 sm:w-80 md:w-full max-w-xs 
               object-cover shadow-2xl 
               animate-float"
  />
</div>

          {/* Text Content */}
          <div className="space-y-4 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
            <p>
              I am a recent Information Science graduate from Addis Ababa University with a passion for
               software development,problem-solving, and building user-focused digital solutions.
            </p>

            <p>
             Throughout my academic journey, I gained hands-on experience developing full-stack web applications 
             and leading university projects,including a lounge management system designed to improve services
              for students and faculty.
            </p>

            <p>
              I enjoy continuously learning new technologies, exploring modern web development
               frameworks, and creating personal projects that strengthen my technical skills and creativity.
               
            </p>

            <p>
              As an aspiring software engineer, my goal is to build scalable, impactful applications that 
              solve real-world challenges, particularly in education, finance, and social services, while
               continuously growing as a developer.
            </p>


            

          </div>
        </div>
      </div>
    </section>
  );
}