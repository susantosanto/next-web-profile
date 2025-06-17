'use client';

import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaLinkedin, FaTwitter, FaGlobe } from 'react-icons/fa';

export default function FinalSection() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [controls, inView]);

  return (
    <>
      {/* SECTION: Let's Collaborate */}
      <section
        id="final"
        ref={ref}
        className="bg-white text-gray-800 py-32 px-6 md:px-32 text-center snap-start"
      >
        <motion.h2
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-light mb-6"
        >
          Let’s Build Something{' '}
          <span className="font-semibold text-indigo-600">Great Together</span>
        </motion.h2>

        <motion.p
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-600 max-w-2xl mx-auto mb-10"
        >
          Whether it&apos;s a startup idea, a web platform, or a portfolio
          refresh, I bring passion, clarity, and commitment to every project.
        </motion.p>

        <motion.button
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, scale: 0.9 },
            visible: { opacity: 1, scale: 1 },
          }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-sm font-medium shadow-lg transition-all"
        >
          <a href="mailto:susantosanto290687@gmail.com">Start Collaboration</a>
        </motion.button>
      </section>

      {/* FOOTER */}
      <footer className="bg-indigo-700 text-white py-10 px-6 md:px-24">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Susanto. All rights reserved.
          </p>
          <div className="flex space-x-5 mt-4 md:mt-0 text-gray-300">
            <FaGithub className="w-5 h-5 hover:text-white transition-colors" />
            <FaLinkedin className="w-5 h-5 hover:text-white transition-colors" />
            <FaTwitter className="w-5 h-5 hover:text-white transition-colors" />
            <FaGlobe className="w-5 h-5 hover:text-white transition-colors" />
          </div>
        </div>
      </footer>
    </>
  );
}
