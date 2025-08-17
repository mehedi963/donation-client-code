import React, { useContext } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import { ThemeContext } from "../../context/ThemeContext"; // ✅ use your existing ThemeProvider
import "swiper/css";
import "swiper/css/pagination";
import { Typewriter } from "react-simple-typewriter";

// Fake testimonial data
const testimonials = [
    {
        id: 1,
        name: "Arif Hossain",
        role: "Regular Donor",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        message:
            "Blood donation is not just saving lives, it gives me inner peace. Every drop counts!",
    },
    {
        id: 2,
        name: "Mou Akter",
        role: "Recipient",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        message:
            "I survived a critical surgery because of timely blood donation. I’m forever grateful.",
    },
    {
        id: 3,
        name: "Rashed Karim",
        role: "Volunteer",
        image: "https://randomuser.me/api/portraits/men/65.jpg",
        message:
            "Organizing blood camps made me realize the true power of humanity. Together we save lives.",
    },
    {
        id: 4,
        name: "Nusrat Jahan",
        role: "First-time Donor",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
        message:
            "At first I was nervous, but the experience was smooth and rewarding. I’ll donate again!",
    },
];

const TestimonialSection = () => {
    const { theme } = useContext(ThemeContext); // ✅ taking theme from your provider

    return (
        <section
            className={`py-16 transition-colors duration-500 ${theme === "dark"
                    ? "bg-gradient-to-b from-gray-900 to-gray-950"
                    : "bg-gradient-to-b from-red-50 to-white"
                }`}
        >
            <div className="container mx-auto px-6 md:px-12 text-center">
                {/* Heading */}
                {/* <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className={`text-3xl md:text-4xl font-bold mb-8 ${theme === "dark" ? "text-red-400" : "text-Black"
                        }`}
                >
                   Our Popular Testimonial 
                </motion.h1> */}

                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className={`text-3xl md:text-4xl font-bold mb-8 ${theme === "dark" ? "text-red-400" : "text-black"
                        }`}
                >
                    <Typewriter
                        words={["Our Popular Testimonial", "What People Say About Blood Donation"]}
                        loop={false}          
                        cursor
                        cursorStyle="|"
                        typeSpeed={70}        
                        deleteSpeed={50}     
                        delaySpeed={2000}  
                    />
                </motion.h2>

                {/* Swiper Carousel */}
                <Swiper
                    modules={[Autoplay, Pagination]}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    spaceBetween={30}
                    slidesPerView={1}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-12"
                >
                    {testimonials.map((item) => (
                        <SwiperSlide key={item.id}>
                            <motion.div
                                whileHover={{ scale: 1.03 }}
                                className={`shadow-lg rounded-2xl p-6 text-left flex flex-col items-center transition-colors duration-500 ${theme === "dark" ? "bg-gray-800" : "bg-white"
                                    }`}
                            >
                                {/* Avatar */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-20 h-20 rounded-full border-4 border-red-500 mb-4 object-cover"
                                />

                                {/* Message */}
                                <p
                                    className={`italic mb-4 ${theme === "dark" ? "text-gray-300" : "text-gray-700"
                                        }`}
                                >
                                    “{item.message}”
                                </p>

                                {/* Name & Role */}
                                <h4
                                    className={`text-lg font-semibold ${theme === "dark" ? "text-white" : "text-gray-900"
                                        }`}
                                >
                                    {item.name}
                                </h4>
                                <span
                                    className={`text-sm ${theme === "dark" ? "text-red-400" : "text-red-600"
                                        }`}
                                >
                                    {item.role}
                                </span>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default TestimonialSection;
