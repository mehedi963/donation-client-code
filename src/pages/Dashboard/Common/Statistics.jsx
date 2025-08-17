import { BsFillHouseDoorFill } from "react-icons/bs";
import AdminStatistics from "../../../components/Dashboard/Statistics/AdminStatistics";
import useAuth from "../../../hooks/useAuth";
import { motion } from "framer-motion";

const Statistics = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative flex flex-col justify-center rounded-2xl bg-gradient-to-r from-amber-100 to-pink-200 shadow-xl"
      >
        {/* Icon */}
        <div className="absolute -top-6 left-6 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-tr from-pink-600 to-pink-400 shadow-lg shadow-pink-500/40">
          <BsFillHouseDoorFill className="w-7 h-7 text-white" />
        </div>

        {/* Content */}
        <div className="p-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 drop-shadow-sm">
            Welcome,{" "}
            <span className="text-pink-600">
              {user?.displayName || "Donor"}
            </span>
            !
          </h1>
          <p className="mt-3 text-gray-600 text-lg">
            We’re glad to have you back. Explore your dashboard for insights and
            updates.
          </p>
        </div>
      </motion.div>

      {/* Statistics Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <AdminStatistics />
      </motion.div>
    </div>
  );
};

export default Statistics;
