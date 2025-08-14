import { Description, Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import {loadStripe} from '@stripe/stripe-js';
import {
  Elements,
} from '@stripe/react-stripe-js';
import CheckoutForm from '../Form/CheckoutForm';

const stripePromise = loadStripe(import.meta.env.VITE_PK_KEY);

const FundModal = ({ closeModal, isOpen }) => {
    const { user } = useAuth()
    
    const [amount, setAmount] = useState('')
    const [funding, setFunding] = useState({
        donatorName: user?.displayName,
        donatorEmail: user?.email,
        donatorPhoto: user?.photoURL,
        donarAmount: 0,
        donationDate: new Date().toISOString(),
    })

    useEffect(() => {
        setFunding(prev => {
            return {
                ...prev,
                donatorName: user?.displayName,
                donatorEmail: user?.email,
                donatorPhoto: user?.photoURL,
                donarAmount: 0,
            }
        })
    }, [user])
    const handleAmount = values => {
        const amounts = parseInt(values) || 0;
        console.log(amounts);
        setAmount(amounts);
        // setFunding({
        //     ...funding,
        //      donarAmount : amount
        // } )
        //or
        setFunding(prev => {
            return {
                ...prev,
                donarAmount: amounts,
            }
        })
    }
    console.log(funding);
    return (
        <Dialog open={isOpen} onClose={closeModal} className="relative z-50">
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                <DialogPanel className="max-w-lg space-y-4 border bg-white p-12">
                    <DialogTitle className="font-bold text-xl">Give Fund By Donation </DialogTitle>
                    <Description className="font-semibold">Your small contribution can make a big impact.</Description>

                    <div className="bg-white p-6 rounded-lg shadow-lg w-[400px] space-y-4">
                        <h2 className="text-lg font-bold">Give Fund</h2>
                        <input
                            type="number"
                            className="input input-bordered w-full"
                            placeholder="Enter amount"
                            value={amount}
                            onChange={e => handleAmount(e.target.value)}
                            min={1}
                            required
                        />

                        <p>Amount : ${amount}</p>
                        <Elements stripe={stripePromise}>
                            <CheckoutForm closeModal={closeModal} amount ={amount} funding={funding}/>
                        </Elements>
                       
                    </div>

                </DialogPanel>
            </div>
        </Dialog>



    );
};

export default FundModal;