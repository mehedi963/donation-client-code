import { Description, Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../Form/CheckoutForm';

const stripePromise = loadStripe(import.meta.env.VITE_PK_KEY);

const FundModal = ({ closeModal, isOpen }) => {
  const { user } = useAuth();

  const [amount, setAmount] = useState('');
  const [funding, setFunding] = useState({
    donatorName: user?.displayName,
    donatorEmail: user?.email,
    donatorPhoto: user?.photoURL,
    donarAmount: 0,
    donationDate: new Date().toISOString(),
  });

  useEffect(() => {
    setFunding(prev => ({
      ...prev,
      donatorName: user?.displayName,
      donatorEmail: user?.email,
      donatorPhoto: user?.photoURL,
      donarAmount: 0,
    }));
  }, [user]);

  const handleAmount = values => {
    const amounts = parseInt(values) || 0;
    setAmount(amounts);
    setFunding(prev => ({
      ...prev,
      donarAmount: amounts,
    }));
  };

  return (
    <Dialog open={isOpen} onClose={closeModal} className="relative z-50">
      <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
        <DialogPanel className="w-full max-w-md space-y-4 border bg-white dark:bg-gray-900 dark:text-white p-6 sm:p-8 rounded-lg shadow-lg">
          <DialogTitle className="font-bold text-xl text-center">
            Give Fund By Donation
          </DialogTitle>
          <Description className="font-semibold text-center">
            Your small contribution can make a big impact.
          </Description>

          <div className="space-y-4">
            <h2 className="text-lg font-bold">Give Fund</h2>
            <input
              type="number"
              className="input input-bordered w-full p-2 border rounded-md"
              placeholder="Enter amount"
              value={amount}
              onChange={e => handleAmount(e.target.value)}
              min={1}
              required
            />

            <p className="font-medium">Amount : ${amount}</p>

            <Elements stripe={stripePromise}>
              <CheckoutForm closeModal={closeModal} amount={amount} funding={funding} />
            </Elements>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default FundModal;
