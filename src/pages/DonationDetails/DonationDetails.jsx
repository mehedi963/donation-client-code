import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import Container from '../../components/Shared/Container';
import Button from '../../components/Shared/Button/Button';
import PurchaseModal from '../../components/Modal/PurchaseModal';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { ThemeContext } from '../../context/ThemeContext';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaClock, FaHospital, FaMapMarkerAlt, FaTint } from 'react-icons/fa';
import { MdLocationCity, MdMap } from 'react-icons/md';

const DonationDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const [request, setRequest] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useContext(ThemeContext);

  const closeModal = () => setIsOpen(false);

  const fetchRequest = async () => {
    try {
      const res = await axiosSecure.get(`/create-donation-request/${id}`);
      setRequest(res.data);
    } catch (err) {
      console.log(err);
      toast.error('Failed to load donation request');
    }
  };

  useEffect(() => {
    fetchRequest();
    AOS.init({ duration: 800, once: true });
  }, [id]);

  const {
    bloodGroup,
    donationDate,
    donationTime,
    fullAddress,
    hospitalName,
    recipientDistrict,
    recipientName,
    recipientUpazila,
    status,
    requestMessage,
    _id,
  } = request;

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    
  };

  return (
    <Container>
      <div className={`mt-12 mx-auto flex flex-col lg:flex-row gap-12`}>
        <div
          className="flex-1 space-y-6"
          data-aos="fade-up"
        >
          <h2 className={`text-3xl font-bold ${theme === 'dark' ? 'text-gray-900' : ' text-gray-900'}`}>
            Donation Request Details
          </h2>

          {/* Card */}
          <div
            className={`p-6 rounded-xl shadow-2xl 
                        ${theme === 'dark' ? 'bg-gray-900 shadow-gray-800' : 'bg-gray-50 shadow-gray-200'} 
                        space-y-5 transition-colors duration-300`}
          >
            <div className="flex justify-between items-center">
              <h3 className={`text-xl font-semibold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>
                Recipient Name: {recipientName}
              </h3>
              {status && (
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[status]}`}
                >
                  Status: {status.toUpperCase()}
                </span>
              )}
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              <div className="space-y-3">
                <p className="flex items-center gap-2">
                  <MdLocationCity className="text-blue-500" /> District: {recipientDistrict}
                </p>
                <p className="flex items-center gap-2">
                  <MdMap className="text-purple-500" /> Upazila: {recipientUpazila}
                </p>
                <p className="flex items-center gap-2">
                  <FaHospital className="text-blue-500" /> Hospital: {hospitalName}
                </p>
                <p>
                  <strong>Address:</strong> {fullAddress}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <FaTint className="text-red-500" /> <span className="text-lg font-semibold">{bloodGroup}</span>
                </div>
                <p className="flex items-center gap-2">
                  <FaClock className="text-green-500" /> {donationDate} at {donationTime}
                </p>
                {requestMessage && (
                  <p>
                    <strong>Message:</strong> {requestMessage}
                  </p>
                )}
              </div>
            </div>

            {/* Donate Button */}
            {status === 'pending' && (
              <div className="mt-4">
                <Button onClick={() => setIsOpen(true)} label="Donate" />
              </div>
            )}
          </div>
        </div>
      </div>

      <PurchaseModal
        closeModal={closeModal}
        donationId={_id}
        isOpen={isOpen}
        refresh={fetchRequest}
      />
    </Container>
  );
};

export default DonationDetails;
