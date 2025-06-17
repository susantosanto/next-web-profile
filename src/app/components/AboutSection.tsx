'use client';
import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { FaCss3, FaHtml5, FaLaravel, FaNodeJs, FaReact } from 'react-icons/fa';
import { IoLogoJavascript } from 'react-icons/io';
import {
  SiFigma,
  SiFramer,
  SiMongodb,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPrisma,
} from 'react-icons/si';
import { BsFiletypeSql } from 'react-icons/bs';

export default function AboutSection() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [inView, controls]);

  return (
    <div
      id="about"
      ref={ref}
      className="h-screen snap-start bg-[#f9f9f9] relative overflow-hidden text-[#3f20f8]"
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

      {/* Konten Teks */}
      <div className="h-full w-full px-24 py-32 relative">
        <motion.div
          className="absolute top-24 left-24 max-w-md"
          initial="hidden"
          animate={controls}
          variants={fadeRight}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl font-bold mb-6">
            <span className="text-black">About </span>Me
          </h1>
          <p className="text-gray-700">
            I&apos;m Susanto, a passionate web developer with over 2 years of
            experience in building modern, scalable, and user-friendly
            applications. I specialize in frontend technologies like ReactJS and
            Next.js, as well as backend development using ExpressJS. Beyond
            coding, I enjoy exploring new technologies, collaborating with
            creative teams, and delivering high-quality digital experiences.
          </p>
        </motion.div>

        <motion.div
          className="absolute bottom-24 right-24 max-w-md"
          initial="hidden"
          animate={controls}
          variants={fadeLeft}
          transition={{ duration: 1.2 }}
        >
          <h1 className="text-5xl font-bold mb-6">Tools</h1>
          <p className="text-gray-700">
            In building applications, I&apos;m equipped with just the right
            tools, and can absolutely function independently of them to deliver
            fast, resilient solutions optimized for scale — performance and
            scalability are priorities on my radar.
          </p>
          <div className="mt-10 flex flex-wrap gap-5">
            <FaHtml5 className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <FaCss3 className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <IoLogoJavascript className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <SiPhp className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <FaReact className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <SiNextdotjs className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <FaNodeJs className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <SiPrisma className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <FaLaravel className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <BsFiletypeSql className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <SiPostgresql className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <SiMongodb className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <SiFramer className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
            <SiFigma className="text-gray-700 text-4xl hover:text-[#3f20f8]" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function DotGrid() {
  return (
    <div className="grid grid-cols-6 gap-1 opacity-50">
      {Array.from({ length: 36 }).map((_, i) => (
        <div key={i} className="w-1 h-1 bg-[#3f20f8] rounded-full" />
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
