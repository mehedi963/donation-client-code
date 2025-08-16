import React, { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import { FaTint, FaTimesCircle, FaHeartbeat, FaHistory } from 'react-icons/fa';
import { Link } from 'react-router';

const FradSection = () => {
  const { theme } = useContext(ThemeContext); // light or dark

  const infoItems = [
    { icon: <FaTint size={20} className="text-red-500" />, text: 'Blood and Blood Content' },
    { icon: <FaTimesCircle size={28} className="text-red-500" />, text: "When You Can't Donate Blood" },
    { icon: <FaHeartbeat size={28} className="text-red-500" />, text: 'Post Blood Donation' },
    { icon: <FaHistory size={28} className="text-red-500" />, text: 'History of Blood Donation' },
  ];

  return (
    <div className={`flex flex-col md:flex-row items-center justify-between p-10 md:p-16 gap-10 transition-colors duration-500 ${theme === 'dark' ? 'bg-gray-600 text-white' : 'bg-[#EBE9DF] text-gray-900'}`}>
      
      {/* Left Side: Heading + Buttons */}
      <div className="flex flex-col items-start md:w-1/2 space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">
          Donate Blood on Your 19th Birthday
        </h2>
        <p className="text-lg md:text-xl font-medium">
          Quantum Voluntary Blood Donation Program - Blood Camp
        </p>
        <div className="flex space-x-4">
          <Link to='/dashboard/create-donation-requests'><button className="px-6 py-2 border-2 border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition transform hover:scale-105">
            Donate Blood
          </button></Link>
          <Link to=''><button className="px-6 py-2 border-2 border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition transform hover:scale-105">
            Donation Fund
          </button></Link>
        </div>
      </div>

      {/* Right Side: Circular Items */}
      <div className="md:w-1/2 relative flex items-center justify-center h-96">
  {/* Main Circle */}
  <div className={`rounded-full w-56 h-56 flex items-center justify-center shadow-lg transition transform hover:scale-105 ${theme === 'dark' ? 'bg-red-700' : 'bg-red-100'}`}>
    <span className={`text-center font-bold ${theme === 'dark' ? 'text-white' : 'text-red-700'} text-lg md:text-xl`}>
      There's NO <br /> Alternative of Blood
    </span>
  </div>

  {/* Info Items positioned around the main circle */}
  {infoItems.map((item, index) => {
    // calculate rotation angle for 4 items (360 / 4 = 90 degrees)
    const angle = index * (360 / infoItems.length);
    return (
      <div
        key={index}
        className={`absolute flex flex-col items-center justify-center transition transform hover:scale-110`}
        style={{
          transform: `rotate(${angle}deg) translate(10rem)  rotate(-${angle}deg)`,
        }}
      >
        <div className={`p-3 rounded-full shadow-lg ${theme === 'dark' ? 'bg-red-800' : 'bg-red-50'} flex items-center justify-center`}>
          {item.icon}
        </div>
        <p className={`mt-2 text-sm font-medium text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          {item.text}
        </p>
      </div>
    );
  })}
</div>


          
    </div>
  );
};

export default FradSection;
