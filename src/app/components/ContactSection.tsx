'use client';

import { motion } from 'framer-motion';
import { useAnimation } from 'framer-motion';
import { useEffect } from 'react';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';

export default function ContactSection() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [controls, inView]);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  };

  const handleScroll = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>,
    targetId: string,
  ) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-[#f9f9f9] h-screen w-screen relative overflow-hidden snap-start flex items-center justify-center px-6"
    >
      <motion.div
        className="max-w-2xl text-center space-y-6"
        initial="hidden"
        animate={controls}
        variants={sectionVariants}
      >
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900">
          Let’s create something{' '}
          <span className="text-indigo-600">amazing</span>
        </h2>
        <p className="text-gray-600 text-lg md:text-xl">
          Have an idea or project in mind? I&apos;d love to hear from you.
        </p>

        {/* Tombol Navigasi ke Bagian Lain di Halaman */}
        <Link href="#final" scroll={false}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => handleScroll(e, '#final')}
            className="inline-block rounded-sm px-8 py-3 text-white bg-indigo-600 hover:bg-indigo-700 transition-colors duration-300 shadow-lg cursor-pointer"
          >
            Send me a message
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}
