"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import Image from "next/image";
import Footer from "@/component/footer";
import { Mail, PhoneCallIcon,MapPin,Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function Contacts() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSent, setIsSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): Partial<FormData> => {
    const validationErrors: Partial<FormData> = {};

    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!formData.name.trim()) {
      validationErrors.name = "Name is required.";
    } else if (!nameRegex.test(formData.name)) {
      validationErrors.name = "Name must contain only letters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      validationErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      validationErrors.email = "Invalid email format.";
    }

    const wordCount = formData.message.trim().split(/\s+/).length;
    if (!formData.message.trim()) {
      validationErrors.message = "Message is required.";
    } else if (wordCount > 500) {
      validationErrors.message = "Message cannot exceed 500 words.";
    }

    return validationErrors;
  };

  const sendEmail = async () => {
    try {
    await emailjs.send(
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
  {
    from_name: formData.name,
    to_name: "Rewda Ahmed",
    message: formData.message,
    reply_to: formData.email,
  },
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
);

      setIsSent(true);
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => setIsSent(false), 5000);
    } catch (error) {
      console.error("Email send failed:", error);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      sendEmail();
    }
  };

  return (
    <div className="min-h-screen px-6 bg-[#fff3f0] dark:bg-[#0B1220]  text-gray-900 dark:text-gray-100 ">
      {/* TITLE */}
      <div className="text-center mb-12 ">
         
        <h1 className="text-3xl sm:text-6xl font-bold font-sans-serif text-center mb-12">
          <span className="bg-gradient-to-r
    from-pink-900 via-yellow-500 to-green-900
    dark:from-pink-500 dark:via-purple-500 dark:to-yellow-500
    bg-clip-text text-transparent">  Get in Touch</span>
        
        </h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300 text-lg">
          Feel free to contact me anytime.
        </p>
      </div>

      {/* SECTION */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 sm:grid-cols-1 gap-12 rounded-2xl p-10 shadow-lg bg-[#F6DFF8] dark:bg-gray-950 border border-gray-200 dark:border-gray-800 transition-colors duration-300">
      
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-3xl font-semibold mb-4">Let&apos;s talk</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-8">
            I&apos;m currently available for new projects. Feel free to send me a
            message.
          </p>

          <div className="space-y-6">
            {/* Email */}
            <div className="flex items-center gap-4">
              <Mail className="rounded-full text-green-900"/>
              {/* <Image src="/email2.jpg" alt="Email" width={40} height={40} className="rounded-full" /> */}
              <p className="text-gray-700 dark:text-gray-200">rewdaahmed128@gmail.com</p>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <PhoneCallIcon  className="rounded-full  text-green-900 "/>
              {/* <Image src="/phone.jpg" alt="Phone" width={40} height={40} className="rounded-full bg-green-900 dark:bg-gray-900" /> */}
              <p className="text-gray-700 dark:text-gray-200">+251-977-777-810</p>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <MapPin className="rounded-full text-green-900"/>
              {/* <Image src="/location.jpg" alt="Location" width={40} height={40} className="rounded-full" /> */}
              <p className="text-gray-700 dark:text-gray-200">Addis Ababa, Ethiopia</p>
            </div>

            {/* Social Links */}
            <div className="flex gap-5 mt-8">
              <a
                href="https://t.me/Rewdetulanwar12"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3 rounded-full bg-green-900 dark:bg-gray-900 hover:bg-white transition duration-300"
              >
                <Send
                  size={22}
                  className="text-gray-400 group-hover:text-black transition duration-300 group-hover:scale-110"
                />
                {/* <Image src="/telegram.webp" alt="Telegram" width={40} height={40} /> */}
              </a>

              <a
                href="https://www.linkedin.com/in/rewda-ahmed"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3 rounded-full bg-green-900 dark:bg-gray-900 hover:bg-white transition duration-300"
              >
                 <FaLinkedin
                  size={22}
                  className="text-gray-400 group-hover:text-black transition duration-300 group-hover:scale-110"
                />
                {/* <Image src="/likeden.webp" alt="LinkedIn" width={40} height={40} /> */}
              </a>

              <a
                href="https://github.com/meymu"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-3 rounded-full bg-green-900 dark:bg-gray-900 hover:bg-white transition duration-300"
              >
                <FaGithub size={22}
                  className="text-gray-400  group-hover:text-black transition duration-300 group-hover:scale-110"
                />
                {/* <Image src="/mami.png" alt="GitHub" width={40} height={40} /> */}
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 transition-colors duration-300"
        >
          <label className="text-gray-700 dark:text-gray-200 font-medium">Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}

          <label className="text-gray-700 dark:text-gray-200 font-medium">Your Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          {errors.email && (
            <p className="text-red-400 text-sm">{errors.email}</p>
          )}

          <label className="text-gray-700 dark:text-gray-200 font-medium">Your Message</label>
          <textarea
            name="message"
            rows={8}
            placeholder="Enter your message"
            value={formData.message}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
          />
          {errors.message && (
            <p className="text-red-400 text-sm">{errors.message}</p>
          )}

          <button
            type="submit"
            className="w-50 ml-62 mt-4 bg-green-900  text-white dark:bg-yellow-600 dark:text-black font-semibold py-3 rounded-lg hover:bg-yellow-500 transition-colors"
          >
            Submit Now
          </button>

          {isSent && (
            <p className="text-green-400 text-sm mt-3 font-medium">
              Your message has been sent successfully!
            </p>
          )}
        </form>
      </div>

      
    </div>
  );
}
