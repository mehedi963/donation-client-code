import img from '../../assets/images/madison.jpg'
import img2 from '../../assets/images/lena.jpg'
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { useContext } from "react";
import { ThemeContext } from '../../context/ThemeContext';


const Banner = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  return (
    <section
      className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center bg-cover bg-center"
      style={{
        backgroundImage: theme === "dark"
          ? `url(${img})`
          : `url(${img2})`,
      }}
    >
      <div className={`absolute inset-0 ${theme === "dark" ? "" : "bg-black/50"}`}></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 px-6"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-6">
          <Typewriter
            words={["Donate Blood,", "Save Lives,", "Be a Hero!"]}
            loop
            cursor
            cursorStyle="_"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={2000}
          />
        </h1>

        <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Blood Donate is a <span className="font-semibold">real-time free platform</span> 
          to help blood searchers connect with voluntary donors across Bangladesh.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition"
          >
            <Link to='/dashboard/create-donation-requests'>Join as a Donor</Link>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/search-donors")}
            className="bg-white border-2 border-red-600 hover:bg-red-100 text-red-600 font-semibold py-3 px-6 rounded-lg shadow-lg transition"
          >
            <Link to='/search-donors'>Search Donors</Link>
          </motion.button>
        </div>
      </motion.div>

       
    </section>
  );
};

export default Banner;




