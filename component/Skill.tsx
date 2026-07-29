import { motion } from "framer-motion";

export default function Skill() {
  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 80 },
    { name: "Next.js", level: 75 },
    { name: "Node.js", level: 70 },
    { name: "Express.js", level: 65 },
    { name: "Git & GitHub", level: 90 },
  ];

  return (
    <section className=" bg-[#fff3f0] dark:bg-[#0B1220] py-8 px-6">
      {/* Center Container */}
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl sm:text-6xl font-bold font-sans-serif text-center mb-12">
          <span className="bg-gradient-to-r
    from-pink-900 via-yellow-500 to-green-900
    dark:from-pink-500 dark:via-purple-500 dark:to-yellow-500 bg-clip-text text-transparent">
            Tech Stack
          </span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-700 dark:text-white">
                  {skill.name}
                </span>
                <span className=" text-gray-700 dark:text-gray-300">
                  {skill.level}%
                </span>
              </div>

              <div className="w-full h-3 bg-gray-300 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-orange-300 via-yellow-400 to-green-900 dark:from-pink-500 dark:via-purple-500 dark:to-yellow-500"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{
                    duration: 1.2,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}