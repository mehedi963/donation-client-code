import React from 'react';
import useAuth from '../../../hooks/useAuth';
import VolunteerAdmist from './VolunteerAdmist';
import { BsFillHouseDoorFill } from 'react-icons/bs';

const VolunteerStatistic = () => {
    const { user } = useAuth()
    return (
        <div className='mt-10'>
            
                    <div className='relative flex flex-col justify-center bg-clip-border rounded-xl bg-amber-200 text-gray-700 shadow-lg'>
                                <div
                                  className={`bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center from-pink-600 to-pink-400 text-white shadow-pink-500/40`}
                                >
                                  <BsFillHouseDoorFill className='w-6 h-6 text-white' />
                                </div>
                                <div className='p-4 text-center'>
                                  <p className='block antialiased font-sans text-4xl leading-normal font-semibold text-blue-gray-600 '>
                                    Welcome, {user?.displayName || 'Donor'}!
                                  </p>
                                  
                                </div>
                              </div>
                
           

            <div>
                <VolunteerAdmist></VolunteerAdmist>
            </div>
        </div>
    );
};

export default VolunteerStatistic;