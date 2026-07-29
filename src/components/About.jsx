import React from 'react';
import { motion } from 'framer-motion';
import profileImage from '../assets/about/sathwick-avatar-new.jpg';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const PythonIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M64 8.2c-31.1 0-29.2 13.5-29.2 13.5l3.1 32.1h32.1v4.6H21.5s-13.5-1.9-13.5 29.2c0 31.1 11.9 29.8 11.9 29.8h19.1v-27s-.6-32.1 32.1-32.1h27.4s11.5 0 11.5-11.5V27.3S105.4 8.2 64 8.2zm-14.7 9.8c2.6 0 4.6 2 4.6 4.6S51.9 27.2 49.3 27.2s-4.6-2-4.6-4.6 2-4.6 4.6-4.6z"/>
      <path fill="#FFD343" d="M64 119.8c31.1 0 29.2-13.5 29.2-13.5l-3.1-32.1H78v-4.6h48.5s13.5 1.9 13.5-29.2c0-31.1-11.9-29.8-11.9-29.8h-19.1v27s.6 32.1-32.1 32.1H51.5c-11.5 0-11.5 11.5-11.5 11.5v20.4s.2 19.1 41.6 19.1zm14.7-9.8c-2.6 0-4.6-2-4.6-4.6s2-4.6 4.6-4.6 4.6 2 4.6 4.6-2 4.6-4.6 4.6z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Python</span>
  </div>
);

const ReactIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <g stroke="#00d8ff" strokeWidth="4.5" fill="none" transform="translate(10, 10)">
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(30 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(90 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(150 54 54)" />
        <circle cx="54" cy="54" r="7" fill="#00d8ff" />
      </g>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">React.js</span>
  </div>
);

const FirebaseIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#FFCA28" d="M24.4 93.6l10-63.5c.3-1.8 1.9-3 3.7-2.6.9.2 1.6.8 1.9 1.6l11.4 22.8-27 41.7z"/>
      <path fill="#FFA000" d="M72 50.4L58.5 23.5c-.8-1.7-2.9-2.4-4.6-1.5-.7.4-1.2 1-1.4 1.7L41.3 43 72 50.4z"/>
      <path fill="#F57C00" d="M23.1 94.6l5.7-36.2 46 41.5c-1.3 1.2-3.1 1.7-4.8 1.3L23.1 94.6z"/>
      <path fill="#FF3D00" d="M72.9 50l-14 28-17.6-35.1 30.7 7.4c.5.1 1 .1 1.4-.1.9-.3 1.6-.9 1.9-1.8l6.1-38.3c.3-1.8-1-3.5-2.8-3.8-1-.1-2 .2-2.6.9L24.4 93.6l45.7 6.4c1.8.3 3.5-1 3.8-2.8.2-.8.1-1.7-.3-2.4L72.9 50z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Firebase</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: Modern Premium Portrait Card */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0 z-20">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full bg-transparent">
            {/* Framer Motion premium card with floating animation and hover lift */}
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="w-full max-w-[280px] rounded-[22px] p-2.5 bg-white/5 backdrop-blur-md border border-[#ff2a2a]/30 shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:shadow-[0_25px_60px_rgba(255,42,42,0.25)] hover:border-[#ff2a2a]/50 transition-all duration-500 overflow-hidden"
            >
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-[16px] bg-gray-800">
                <img 
                  src={profileImage} 
                  alt="Sathwick Varma" 
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PythonIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <ReactIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <FirebaseIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
