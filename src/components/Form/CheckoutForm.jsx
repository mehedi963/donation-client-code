import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import React, { useEffect, useState } from 'react';
 import { RingLoader } from "react-spinners";
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';
import toast from 'react-hot-toast';

const CheckoutForm = ({ closeModal,amount,funding }) => {
    const {user} = useAuth()
    console.log("amount", amount);
    const axiosSecure = useAxiosSecure()
    const stripe = useStripe();
    const elements = useElements();
    const [cardError, setCardError] = useState(null)
    const [processing, setProcessing] = useState(false)
    const [clientSecret, setClientSecret] = useState('')
    console.log(funding);

    useEffect(() => {
    if (funding?.donarAmount) {
      axiosSecure
        .post("/create-payment-intent", funding) 
        .then((res) => {
            console.log(res.data);
          setClientSecret(res.data.clientSecret);
        })
        .catch((err) => {
          console.error("Error creating payment intent:", err);
        });
    }
  }, [funding, axiosSecure]);
  console.log(clientSecret);


    const handleSubmit = async (event) => {
        setProcessing(true)
        // Block native form submission.
        event.preventDefault();

        if (!stripe || !elements || !clientSecret) {
            // Stripe.js has not loaded yet. Make sure to disable
            // form submission until Stripe.js has loaded.
            return;
        }

        // Get a reference to a mounted CardElement. Elements knows how
        // to find your CardElement because there can only ever be one of
        // each type of element.
        const card = elements.getElement(CardElement);

        if (card == null) {
            return;
        }

        // Use your card Element with other Stripe.js APIs
        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card,
        });

        if (error) {
            console.log('[error]', error);
            setCardError(error.message)
        } else {
            console.log('[PaymentMethod]', paymentMethod);
            setCardError(null)
        }
        //taka katar pala
        const result = await stripe
  .confirmCardPayment(clientSecret, {
    payment_method: {
      card: card,
      billing_details: {
        name: user?.displayName,
        email: user?.email,   
      },
    },
  })
  if(result?.error){
    setCardError(result?.error?.message)
    return
    // setProcessing(false)
  }

  if(result?.paymentIntent?.status === 'succeeded'){
    //save donar data DB
    const donationData = {
        ...funding,
        transactionId: result.paymentIntent.id
    };
    try{
        const {data} = await axiosSecure.post('/funding', donationData)
        console.log(data);
        if(data?.insertedId){
    toast.success("Thanks Your Donate")
        }
    }catch(error){
        console.log(error.message);
    }
    finally{
        setProcessing(false)
        setCardError(null)
        closeModal()
    }
  }
 console.log(result);
    };

    return (
        <form onSubmit={handleSubmit}>
            <CardElement
                options={{
                    style: {
                        base: {
                            fontSize: '16px',
                            color: '#424770',
                            '::placeholder': {
                                color: '#aab7c4',
                            },
                        },
                        invalid: {
                            color: '#9e2146',
                        },
                    },
                }}
            />
            {cardError && <p className='text-red-600 mb-6'>{cardError}</p>}

            <div className="flex justify-between items-center mt-4">
                <button type="submit" className='btn bg-green-500 text-md p-4' disabled={!stripe || processing}>
                    {
                        processing ? <RingLoader size={30} /> : `Pay $${amount}`
                    }
                </button>
                <button type="button" onClick={closeModal} className="btn btn-outline">Cancel</button>
            </div>
        </form>
    );
};

export default CheckoutForm;