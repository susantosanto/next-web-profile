'use client';
import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const PortfolioSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [controls, inView]);

  // Mapping warna teknologi
  const techColors = {
    Laravel: 'bg-red-100 text-red-800',
    PHP: 'bg-purple-100 text-purple-800',
    MySQL: 'bg-blue-600 text-white',
    ReactJS: 'bg-blue-500 text-white',
    TailwindCSS: 'bg-teal-500 text-white',
    Vite: 'bg-violet-500 text-white',
    Redis: 'bg-pink-500 text-white',
    'Next.js': 'bg-black text-white',
    PostgreSQL: 'bg-blue-400 text-white',
  };

  const projects = [
    {
      title:
        'Sistem Pendukung Keputusan Penilaian Kinerja Guru Menggunakan Metode SAW',
      description:
        'Sistem berbasis web untuk mengevaluasi kinerja guru secara objektif dengan metode SAW (Simple Additive Weighting), dibangun menggunakan Laravel sebagai backend dan MySQL sebagai database.',
      image: '/image/spk.jpg',
      technologies: ['Laravel', 'PHP', 'MySQL'],
    },
    {
      title: 'Web Profile SD Alam Bukit Akasia',
      description:
        'Website profil sekolah dengan antarmuka modern dan desain responsif menggunakan ReactJS, TailwindCSS untuk styling, dan Vite sebagai build tool.',
      image: '/image/akasia.png',
      technologies: ['ReactJS', 'TailwindCSS', 'Vite', 'Redis'],
    },
    {
      title: 'Admin Dashboard',
      description:
        'Dashboard admin untuk sistem manajemen konten blog dengan integrasi PostgreSQL sebagai database relasional dan Next.js sebagai framework SSR.',
      image: '/image/blog.jpg',
      technologies: ['Next.js', 'PostgreSQL', 'TailwindCSS'],
    },
  ];

  return (
    <section
      id="portfolio"
      ref={ref}
      className="bg-[#f9f9f9] h-screen text-gray-900 py-20 px-6 md:px-16 snap-start relative overflow-hidden"
    >
      {/* Pola Latar Belakang Halus */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none z-0">
        <DotGrid />
      </div>

      {/* Judul + Deskripsi */}
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          className="relative z-10 text-4xl md:text-5xl font-light mb-4"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
        >
          My <span className="font-semibold text-indigo-600">Work</span>
        </motion.h2>

        {/* Deskripsi Singkat */}
        <motion.p
          className="text-gray-600 max-w-lg mx-auto mb-5"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Here are some projects I have worked on, ranging from decision support
          systems to modern admin dashboards.
        </motion.p>
      </div>

      {/* Garis Dekoratif di Bawah Judul */}
      <motion.div
        className="relative z-10 mx-auto w-24 h-0.5 bg-gradient-to-r from-indigo-500 to-transparent mb-8"
        initial={{ scaleX: 0 }}
        animate={controls}
        variants={{
          hidden: { scaleX: 0 },
          visible: { scaleX: 1 },
        }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      {/* Grid Proyek */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 z-10 relative"
        initial="hidden"
        animate={controls}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="relative h-[53vh] max-h-[600px] overflow-hidden bg-cover bg-center border border-gray-200 group rounded-xl shadow-xl hover:shadow-xl transition-shadow duration-300"
            style={{ backgroundImage: `url(${project.image})` }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {/* Overlay Putih Blur */}
            <div className="absolute inset-0 bg-white/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <div className="p-6 w-full text-gray-800">
                <h3 className="text-xl font-medium mb-2">{project.title}</h3>
                <p className="text-sm text-gray-700 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className={`text-xs px-2 py-1 rounded-none transition-transform duration-200 hover:scale-105 ${
                        techColors[tech as keyof typeof techColors] ||
                        'bg-gray-200 text-gray-800'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default PortfolioSection;

// Dot Grid sebagai dekorasi latar belakang
function DotGrid() {
  return (
    <div className="grid grid-cols-8 gap-1 w-full h-full">
      {Array.from({ length: 64 }).map((_, i) => (
        <div key={i} className="w-1 h-1 bg-indigo-600 opacity-20" />
      ))}
    </div>
  );
}
