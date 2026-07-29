"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1500;
    const increment = target / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}+
    </span>
  );
}

export default function Stats() {
  const stats = [
    { number: 3, label: "Years Experience" },
    { number: 15, label: "Projects Completed" },
    { number: 10, label: "Happy Clients" },
  ];

  return (
    <section id="stats" className="py-24 bg-[#fff3f0] dark:bg-[#0B1220] text-white">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: false }}
          className="grid md:grid-cols-3 gap-10 text-center"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-10 rounded-2xl bg-green-900 dark:bg-gray-900 shadow-xl hover:scale-105 transition duration-300"
            >
              <h2 className="text-5xl font-bold mb-4  text-white/80 dark:text-purple-500">
                <Counter target={stat.number} />
              </h2>
              <p className="text-lg tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Button */}
        <div className="text-center mt-16">
          <a
            href="#projects"
            className="inline-block px-8 py-3 bg-green-900 dark:bg-purple-600 text-white rounded-full font-semibold hover:opacity-80 transition"
          >
            View My Work →
          </a>
        </div>

      </div>
    </section>
  );
}