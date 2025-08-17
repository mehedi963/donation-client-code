import { motion } from "framer-motion";
import { Users, MapPin, Droplets, Heart, Activity } from "lucide-react";
import React, { useEffect, useState, useContext } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { ThemeContext } from "../../context/ThemeContext";

const StatusSection = () => {
  const [stats, setStats] = useState({
    donors: 0,
    districts: 0,
    bloodGroups: 0,
  });

  const axiosSecure = useAxiosSecure();
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    axiosSecure("/stats")
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));
  }, [axiosSecure]);

  const items = [
    {
      icons: [<Users key={1} />, <Heart key={2} />],
      value: stats.donors,
      label: "Donors",
      color: "text-red-500",
    },
    {
      icons: [<MapPin key={1} />, <Activity key={2} />],
      value: stats.districts,
      label: "Districts",
      color: "text-yellow-500",
    },
    {
      icons: [<Droplets key={1} />, <Heart key={2} />],
      value: stats.bloodGroups,
      label: "Blood Groups",
      color: "text-blue-500",
    },
  ];

  return (
    <section
      className={`py-16 transition-colors duration-500 ${
        theme === "dark" ? "bg-gray-900" : "bg-red-100"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2
          className={`text-3xl md:text-4xl font-bold mb-12 transition-colors duration-500 ${
            theme === "dark" ? "text-red-400" : "text-red-600"
          }`}
        >
           Our Blood Donation Network
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {items.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col items-center p-8 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 ${
                theme === "dark" ? "bg-gray-800" : "bg-white"
              }`}
            >
              <div className="flex items-center space-x-3 mb-4">
                {stat.icons.map((icon, idx) =>
                  React.cloneElement(icon, {
                    className: `w-12 h-12 ${stat.color}`,
                    key: idx,
                  })
                )}
              </div>
              <h3
                className={`text-4xl font-extrabold mb-2 transition-colors duration-500 ${
                  theme === "dark" ? "text-white" : "text-gray-900"
                }`}
              >
                {stat.value}
              </h3>
              <p
                className={`text-lg font-medium transition-colors duration-500 ${
                  theme === "dark" ? "text-gray-300" : "text-gray-600"
                }`}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatusSection;










