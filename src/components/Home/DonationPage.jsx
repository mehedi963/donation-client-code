import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const InfoItem = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:justify-between mb-2">
    <span className="font-semibold text-gray-700">{label}:</span>
    <span className="text-gray-900">{value}</span>
  </div>
);

const DonationPage = ({ donation }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-amber-200 to-amber-100 flex items-center justify-center py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl bg-white shadow-2xl rounded-2xl p-8 sm:p-12 relative overflow-hidden"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-red-600 text-center">
          Donation Request Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <InfoItem label="Recipient Name" value={donation.recipientName} />
          <InfoItem label="Blood Group" value={donation.bloodGroup} />
          <InfoItem label="Location" value={`${donation.recipientUpazila}, ${donation.recipientDistrict}`} />
          <InfoItem label="Hospital" value={donation.hospitalName} />
          <InfoItem label="Address" value={donation.fullAddress} />
          <InfoItem label="Date" value={donation.donationDate} />
          <InfoItem label="Time" value={donation.donationTime} />
        </div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center"
        >
          <Link
            to={`/donation/${donation._id}`}
            className="inline-block bg-gradient-to-r from-green-500 to-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            View Details
          </Link>
        </motion.div>

        {/* Optional subtle floating background circle */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-200 rounded-full mix-blend-multiply opacity-30 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-green-200 rounded-full mix-blend-multiply opacity-30 pointer-events-none"></div>
      </motion.div>
    </div>
  );
};

export default DonationPage;
