import React, { useContext, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import { FaHospital, FaTint } from "react-icons/fa";
import { motion } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { ThemeContext } from "../../context/ThemeContext";

const DonationCarousel = () => {
  const axiosSecure = useAxiosSecure();
  const { theme } = useContext(ThemeContext);
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    axiosSecure
      .get("/create-donation-request")
      .then((res) => setDonations(res.data))
      .catch((err) => console.error(err));
  }, [axiosSecure]);

  return (
    <div className={theme === "dark" ? "bg-gray-900 text-white py-12" : "bg-gray-100 text-black py-12"}>
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-4xl font-bold mb-2">Latest Donation Requests</h2>
        <p className={theme === "dark" ? "text-gray-300" : "text-black"}>
          Here are a few urgent blood donation requests
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{
            delay: 2500,
            pauseOnMouseEnter: true,
            disableOnInteraction: false,
          }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {donations.length > 0 ? (
            donations.map((req) => (
              <SwiperSlide key={req._id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`rounded-2xl shadow-2xl p-6 relative transition-transform hover:scale-105 ${
                    theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
                  }`}
                >
                  <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                    URGENT
                  </span>

                  <h3 className="text-xl font-bold text-red-600 my-3">{req.recipientName}</h3>

                  <p className="flex items-center text-sm mb-1">
                    <FaHospital className="text-red-500 mr-1" />
                    {req.hospitalName}, {req.requesterEmail}
                  </p>

                  <p className="flex items-center text-sm mb-1">
                    <FaTint className="text-red-500 mr-1" />
                    {req.bloodGroup}
                  </p>

                  <p className="text-sm mb-4">📅 Date: {req.donationDate}</p>

                  <Link to={`/donation/${req._id}`}>
                    <button className="mt-2 w-full bg-gradient-to-r from-green-500 to-green-700 text-white px-4 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all">
                      View Details
                    </button>
                  </Link>

                  {/* Optional floating gradient circles */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-red-200 rounded-full mix-blend-multiply opacity-30 pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 w-28 h-28 bg-green-200 rounded-full mix-blend-multiply opacity-30 pointer-events-none"></div>
                </motion.div>
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide>
              <div
                className={`rounded-lg shadow p-5 text-center ${
                  theme === "dark" ? "bg-gray-800 text-white" : "bg-white"
                }`}
              >
                <p>No donation requests available</p>
              </div>
            </SwiperSlide>
          )}
        </Swiper>
      </div>
    </div>
  );
};

export default DonationCarousel;
