"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (
<motion.div
  initial="hidden"
  animate="visible"
  className="flex flex-col lg:flex-row items-center justify-center px-6 sm:px-10 md:px-16 lg:px-20 mt-10 md:mt-32 lg:mt-40 w-full z-[20]"
>
  {/* Left Content */}
  <div className="h-full w-full flex flex-col gap-4 lg:gap-5 justify-center text-center lg:text-start order-1">
    <motion.div
      variants={slideInFromTop}
      className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9] mx-auto lg:mx-0"
    >
      <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
      <h1 className="Welcome-text text-[12px] sm:text-[13px]">
        Full Stack Developer & Brand Technology
      </h1>
    </motion.div>

    <motion.div
      variants={slideInFromLeft(0.5)}
      className="flex flex-col gap-4 lg:gap-6 mt-4 lg:mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-[700px]"
    >
      <span>
        Delivering{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          technology-driven experiences
        </span>
        .
      </span>
    </motion.div>

    <motion.p
      variants={slideInFromLeft(0.8)}
      className="text-sm sm:text-base lg:text-lg text-gray-400 my-4 lg:my-5 max-w-[600px] mx-auto lg:mx-0"
    >
      I specialize in digital marketing, website management, and technical
      solutions that help businesses strengthen their online presence and
      drive sustainable growth. Explore my projects, skills, and
      professional journey.
    </motion.p>

    <motion.a
      href="mailto:akshataindalkar369@gmail.com"
      variants={slideInFromLeft(1)}
      className="py-3 px-6 button-primary text-center text-white cursor-pointer rounded-lg w-fit mx-auto lg:mx-0"
    >
      Get in Touch
    </motion.a>
  </div>

  {/* Right Image */}
  <motion.div
    variants={slideInFromRight(0.8)}
    className="w-full flex justify-center items-center mb-8 lg:mb-0 lg:ml-10 order-2"
  >
    <Image
      src="/hero-bg.svg"
      alt="work icons"
      height={650}
      width={650}
      draggable={false}
      className="select-none w-[280px] sm:w-[350px] md:w-[450px] lg:w-[650px] h-auto"
    />
  </motion.div>
</motion.div>
  );
};
