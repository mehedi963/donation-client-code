import Lottie from 'lottie-react';
import React, { useContext } from 'react';
import lottie from '../../assets/lotties/blood donner.json'
import 'aos/dist/aos.css';
import AOS from 'aos';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';

import { ThemeContext } from '../../context/ThemeContext';
import { Link } from 'react-router';

AOS.init();
const HeroSection = () => {
    const {theme} = useContext(ThemeContext); 

    return (
         <section className={`bg-${theme === 'dark' ? 'gray-900' : 'gray-50'} text-${theme === 'dark' ? 'white' : 'gray-900'}`}>
      <div className="container mx-auto px-6 py-12 lg:py-24 flex flex-col-reverse lg:flex-row items-center justify-between">
        
        {/* Text Section */}
        <motion.div
          data-aos="fade-right"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col justify-center text-center lg:text-left max-w-lg"
        >
          {/* Section Title */}
          <h3 className={`text-sm font-semibold mb-2 uppercase tracking-widest text-${theme === 'dark' ? 'violet-400' : 'violet-600'}`}>
            Make a Difference
          </h3>

          {/* Main Heading */}
           <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
            Blood Donation{' '}
            <span className={`text-${theme === 'dark' ? 'violet-500' : 'violet-600'}`}>
              <Typewriter
                words={['Stops the Drop', 'Saves Lives', 'Creates Hope']}
                loop={0} // Infinite loop: use 0
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl mb-8">
            Blood levels can change quickly. Check your local blood supply and help keep Australia’s supply steady by booking a donation today.
          </p>

          {/* Button */}
          <div className="flex justify-center lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2.5 border rounded-2xl bg-red-500 hover:bg-red-600 text-white"
            >
             <Link to='/about'  > Know More</Link>
            </motion.button>
          </div>
        </motion.div>

        {/* Lottie Animation Section */}
        <motion.div
          data-aos="fade-left"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center items-center w-full lg:w-1/2 h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128 mb-8 lg:mb-0"
        >
          <Lottie animationData={lottie} loop={true} />
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;