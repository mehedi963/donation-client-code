import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ThemeContext } from '../../context/ThemeContext';

const InfoItem = ({ label, value, theme }) => (
  <div className="flex flex-col sm:flex-row sm:justify-between mb-2">
    <span className={`font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{label}:</span>
    <span className={`${theme === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>{value}</span>
  </div>
);

const DonationPage = ({ donation }) => {
  const {theme} = useContext(ThemeContext)
  return (
    <div className={`min-h-screen flex items-center justify-center py-10 px-4 
      ${theme === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-br from-amber-100 via-amber-200 to-amber-100'}`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`w-full max-w-3xl rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-2xl
          ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-black'}`}
      >
        <h2 className={`text-3xl sm:text-4xl font-bold mb-6 text-center 
          ${theme === 'dark' ? 'text-red-400' : 'text-red-600'}`}>
          Donation Request Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <InfoItem label="Recipient Name" value={donation.recipientName} theme={theme} />
          <InfoItem label="Blood Group" value={donation.bloodGroup} theme={theme} />
          <InfoItem label="Location" value={`${donation.recipientUpazila}, ${donation.recipientDistrict}`} theme={theme} />
          <InfoItem label="Hospital" value={donation.hospitalName} theme={theme} />
          <InfoItem label="Address" value={donation.fullAddress} theme={theme} />
          <InfoItem label="Date" value={donation.donationDate} theme={theme} />
          <InfoItem label="Time" value={donation.donationTime} theme={theme} />
        </div>

        <motion.div whileHover={{ scale: 1.05 }} className="text-center">
          <Link
            to={`/donation/${donation._id}`}
            className={`inline-block px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all
              ${theme === 'dark' ? 'bg-gradient-to-r from-green-700 to-green-900 text-white' : 'bg-gradient-to-r from-green-500 to-green-700 text-white'}`}
          >
            View Details
          </Link>
        </motion.div>

        {/* Optional subtle floating background circles */}
        <div className={`absolute top-0 right-0 w-32 h-32 rounded-full mix-blend-multiply opacity-30 pointer-events-none
          ${theme === 'dark' ? 'bg-gray-700' : 'bg-red-200'}`}></div>
        <div className={`absolute bottom-0 left-0 w-48 h-48 rounded-full mix-blend-multiply opacity-30 pointer-events-none
          ${theme === 'dark' ? 'bg-gray-600' : 'bg-green-200'}`}></div>
      </motion.div>
    </div>
  );
};

export default DonationPage;
