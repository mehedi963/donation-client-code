import React, { useEffect, useState } from 'react';
import FundModal from '../Modal/FundModal';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const Funding = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [fundings, setFundings] = useState([])
  const axiosSecure = useAxiosSecure()


  const closeModal = () => {
    setIsOpen(false)
  }

  useEffect(() => {
    try{
       axiosSecure('/funds').then(res =>{
        console.log(res.data);
        setFundings(res.data)
       })
    }catch(error){
      console.log(error.message);
    }
  }, [axiosSecure])

  return (
    <div>


      <div className="p-4 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Funding History</h2>
          <button onClick={() => setIsOpen(true)} className="bg-green-600 text-white px-4 py-2 rounded">Give Fund</button>
          <FundModal closeModal={closeModal} isOpen={isOpen}></FundModal>
        </div>

        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Photo</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Amount</th>
              <th className="border px-4 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {fundings.map((fund, i) => (
              <tr key={i}>
                <td className="border px-4 py-2"><img src={fund.donatorPhoto} alt="" /></td>
                <td className="border px-4 py-2">{fund.donatorName}</td>
                <td className="border px-4 py-2">{fund.donatorEmail}</td>
                <td className="border px-4 py-2">৳{fund.donarAmount}</td>
                <td className="border px-4 py-2">{new Date(fund.donationDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default Funding;

