'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { FaGithub, FaGlobe, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const typingText = "I'm Susanto";

const HeroSection = () => {
  const [displayText, setDisplayText] = useState<string>('');
  const [cursorVisible, setCursorVisible] = useState<boolean>(true);

  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [controls, inView]);

  useEffect(() => {
    let index = 0;
    const typingSpeed = 150;
    const repeatDelay = 5000;

    const type = () => {
      const timer = setInterval(() => {
        if (index < typingText.length) {
          setDisplayText(typingText.substring(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
          const cursorTimer = setInterval(() => {
            setCursorVisible((prev) => !prev);
          }, 600);

          setTimeout(() => {
            clearInterval(cursorTimer);
            setDisplayText('');
            setCursorVisible(true);
            index = 0;
            type();
          }, repeatDelay);
        }
      }, typingSpeed);
    };

    type();

    return () => {};
  }, []);

  return (
    <div
      id="home"
      ref={ref}
      className="min-h-screen snap-start grid grid-cols-2 md:grid-cols-2 px-8 md:px-20 py-16 bg-[#f9f9f9] relative overflow-hidden"
    >
      {/* Ornamen Geometris */}
      <motion.div
        className="absolute top-24 left-60"
        initial="hidden"
        animate={controls}
        variants={fadeUp}
        transition={{ duration: 1 }}
      >
        <DotGrid />
      </motion.div>

      <motion.div
        className="absolute top-10 right-16"
        initial="hidden"
        animate={controls}
        variants={fadeRight}
        transition={{ duration: 1.2 }}
      >
        <DotGrid />
      </motion.div>

      <motion.div
        className="absolute bottom-24 left-80"
        initial="hidden"
        animate={controls}
        variants={fadeUp}
        transition={{ duration: 1.4 }}
      >
        <DotGrid />
      </motion.div>

      <motion.div
        className="absolute bottom-16 right-20 space-y-2"
        initial="hidden"
        animate={controls}
        variants={fadeLeft}
        transition={{ duration: 1.6 }}
      >
        <DotGrid />
      </motion.div>
      {/* Background Ornaments (Sudut Tajam) */}
      <motion.div
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { opacity: 0, scale: 0.9 },
          visible: { opacity: 0.1, scale: 1 },
        }}
        transition={{ duration: 1.5 }}
        className="absolute w-[400px] h-[400px] bg-gradient-to-br from-indigo-500 to-purple-500 rounded-none -top-32 -left-32 blur-3xl z-0"
      />
      <motion.div
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { opacity: 0, scale: 0.8 },
          visible: { opacity: 0.08, scale: 1 },
        }}
        transition={{ duration: 1.8, delay: 0.4 }}
        className="absolute w-[400px] h-[400px] bg-gradient-to-tr from-blue-400 to-teal-300 rounded-none bottom-10 right-10 blur-2xl z-0"
      />

      {/* Main Content */}
      <div className="flex flex-col justify-center gap-6 relative z-10 mx-10">
        <motion.h1
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: -30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl font-light leading-tight tracking-tight text-gray-800"
        >
          Hello,{' '}
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
            {displayText}
          </span>
          <span
            className={`inline-block w-1 h-7 ml-1 bg-gray-800 align-middle transition-opacity ${
              cursorVisible ? 'opacity-100' : 'opacity-0'
            }`}
          ></span>
        </motion.h1>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: -20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-[#f9f9f9] backdrop-blur-sm inline-flex px-5 py-2 border border-gray-200 shadow-sm max-w-max rounded-sm"
        >
          <h2 className="text-base sm:text-xl font-medium text-gray-700">
            Fullstack Web Developer
          </h2>
        </motion.div>

        <motion.p
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 },
          }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-gray-600 text-sm sm:text-base leading-relaxed pr-0 sm:pr-10 max-w-lg"
        >
          I build fast, scalable, and elegant web applications that turn ideas
          into reality. Passionate about clean code and intuitive user
          experiences.
        </motion.p>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1 },
          }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center mt-4 space-x-4"
        >
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 font-medium shadow-md transition duration-200 rounded-sm">
            Download CV
          </button>

          <div className="border-l border-gray-300 h-8 mx-4"></div>

          <div className="flex space-x-4 text-gray-400">
            <FaGithub className="w-5 h-5 transition-colors hover:text-indigo-600" />
            <FaLinkedin className="w-5 h-5 transition-colors hover:text-indigo-600" />
            <FaTwitter className="w-5 h-5 transition-colors hover:text-indigo-600" />
            <FaGlobe className="w-5 h-5 transition-colors hover:text-indigo-600" />
          </div>
        </motion.div>
      </div>

      {/* Hero Image (Sudut Tajam) */}
      <div className="flex justify-center items-center relative mt-10 md:mt-0">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { rotate: -6, scale: 0.8, opacity: 0 },
            visible: { rotate: -6, scale: 1, opacity: 0.4 },
          }}
          transition={{ duration: 1 }}
          className="absolute w-[360px] h-[450px] bg-gradient-to-r from-indigo-400 to-purple-300 rounded-none -rotate-6 -z-10"
        />

        <motion.div
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.3, delay: 0.3 }}
          whileHover={{
            scale: 1.03,
            rotate: 2,
            transition: {
              type: 'spring',
              stiffness: 160,
              damping: 18,
            },
          }}
          className="rounded-xl overflow-hidden border border-gray-200 drop-shadow-[0_15px_25px_rgba(0,0,0,0.2)] hover:drop-shadow-[0_25px_35px_rgba(0,0,0,0.25)] transition-all duration-500 rotate-4 cursor-pointer animate-float"
        >
          <Image
            src="/foto2.png"
            alt="Foto Profil"
            width={340}
            height={420}
            className="object-cover"
            priority
          />
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;

function DotGrid() {
  return (
    <div className="grid grid-cols-6 gap-1 opacity-50">
      {Array.from({ length: 36 }).map((_, i) => (
        <div key={i} className="w-1 h-1 bg-indigo-200 rounded-full" />
      ))}
    </div>
  );
}

// 🔽 Variants untuk animasi scroll
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 },
};
