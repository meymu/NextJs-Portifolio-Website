"use client";

import { useEffect, useState } from "react";

export default function Testimonials() {
  const testimonials = [
    {
      image: "/testi1.jpg",
      name: "Nigist Sisay",
      job: "Web Developer",
      feedback: "Professional, dedicated, and highly skilled developer!",
      rate: 5,
    },
    {
      image: "/testi12.webp",
      name: "Tsion Demsew",
      job: "Web Developer",
      feedback: "Exceptional work and great communication skills.",
      rate: 4,
    },
    {
      image: "/testi6.png",
      name: "Soloni Dawit",
      job: "Network Engineer",
      feedback: "Great to work with and delivers quality results.",
      rate: 5,
    },
    {
      image: "/testi7.png",
      name: "Mihret Daniel",
      job: "UI/UX Designer",
      feedback: "Highly recommend for any development project.",
      rate: 4,
    },
    {
      image: "/testi8.webp",
      name: "Hewan Zewdie",
      job: "Data Scientist",
      feedback: "Excellent work and very professional.",
      rate: 5,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  // Clean auto slide (runs once)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 px-2">

     <h1 className="text-3xl sm:text-6xl font-bold font-sans-serif text-center mb-24">
          <span className="bg-gradient-to-r
    from-pink-900 via-yellow-500 to-green-900
    dark:from-pink-500 dark:via-purple-500 dark:to-yellow-500
    bg-clip-text text-transparent">
            What People Says
          </span>
        </h1>

      <div className="relative w-full max-w-6xl overflow-hidden">

        {/* Arrows */}
        <button
          onClick={prevTestimonial}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/30 dark:bg-white/10 backdrop-blur-md p-2 rounded-full text-xl sm:text-2xl hover:scale-110 transition"
        >
          ❮
        </button>

        <button
          onClick={nextTestimonial}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/30 dark:bg-white/10 backdrop-blur-md p-2 rounded-full text-xl sm:text-2xl hover:scale-110 transition"
        >
          ❯
        </button>

        {/* Slider */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="min-w-full px-4"
            >
              <div className="bg-white/30 dark:bg-white/10 backdrop-blur-lg border border-white/40 dark:border-white/20 shadow-xl rounded-3xl p-6 sm:p-8 text-center text-gray-800 dark:text-white">

                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-4 object-cover border-2 border-white"
                />

                <h2 className="font-semibold text-lg sm:text-xl">
                  {testimonial.name}
                </h2>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {testimonial.job}
                </p>

                <p className="text-sm sm:text-base mb-4">
                  "{testimonial.feedback}"
                </p>

                <div className="text-yellow-400 text-lg">
                  {"⭐".repeat(testimonial.rate)}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}