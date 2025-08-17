import React, { useEffect, useState, useContext } from "react";
import FundModal from "../Modal/FundModal";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { ThemeContext } from "../../context/ThemeContext";

const ITEMS_PER_PAGE = 5;

const Funding = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fundings, setFundings] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const axiosSecure = useAxiosSecure();
  const { theme } = useContext(ThemeContext);

  const closeModal = () => setIsOpen(false);

  useEffect(() => {
    axiosSecure("/funds")
      .then((res) => setFundings(res.data))
      .catch((error) => console.error(error.message));
  }, [axiosSecure]);

  const totalPages = Math.ceil(fundings.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = fundings.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  return (
    <div
      className={`p-4 max-w-6xl mx-auto transition-colors duration-300 min-h-screen
        ${theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Funding History</h2>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-md transition"
        >
          + Give Fund
        </button>
        <FundModal closeModal={closeModal} isOpen={isOpen} />
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-200">
          <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Photo</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((fund, i) => (
              <tr
                key={i}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <td className="px-4 py-3">
                  <img
                    src={fund.donatorPhoto}
                    alt="Donator"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </td>
                <td className="px-4 py-3">{fund.donatorName}</td>
                <td className="px-4 py-3">{fund.donatorEmail}</td>
                <td className="px-4 py-3 font-semibold text-green-600">
                  ${fund.donarAmount}
                </td>
                <td className="px-4 py-3">
                  {new Date(fund.donationDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="grid gap-4 mt-6 md:hidden">
        {currentItems.map((fund, i) => (
          <div
            key={i}
            className="p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
          >
            <div className="flex items-center gap-3">
              <img
                src={fund.donatorPhoto}
                alt="Donator"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold">{fund.donatorName}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{fund.donatorEmail}</p>
              </div>
            </div>
            <div className="mt-3 flex justify-between text-sm">
              <span className="font-medium text-green-600">
                ${fund.donarAmount}
              </span>
              <span>{new Date(fund.donationDate).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: totalPages }, (_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(idx + 1)}
            className={`px-3 py-1 rounded-md text-sm font-medium transition ${
              currentPage === idx + 1
                ? "bg-green-600 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-green-100 dark:hover:bg-gray-600"
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Funding;
