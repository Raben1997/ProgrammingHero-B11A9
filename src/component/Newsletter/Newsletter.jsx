import React, { useState } from 'react';
import { toast } from 'react-toastify';
import SweetAlert2 from 'react-sweetalert2';

const Newsletter = () => {

    const [swalProps, setSwalProps] = useState({});

    const handleNewsletter = (e) => {

        e.preventDefault();
        const email = e.target.email.value;
        // console.log(email);
        if (email) {
            setSwalProps({
                show: true,
                title: 'Subscribed!',
                text: 'You have successfully subscribed to the newsletter.',
                icon: 'success',
            });
        } else {
            toast.error("Email field is required.");
        }
    }


    return (
        <div className='py-8 md:py-12 lg:py-16 xl:py-20 bg-base-200'>
            <div className='container-box'>
                <div className='max-w-xl mx-auto bg-base-200 p-6 md:p-10 rounded-2xl'>
                    <h3 className='pb-2 md:pb-3 lg:pb-4'>Subscribe to our Newsletter</h3>
                    <p className='pb-4 md:pb-6 lg:pb-8'>Stay to our newsletter and stay updated.</p>
                    <form onSubmit={handleNewsletter}>
                        <div className="relative z-0 w-full mb-5 group">
                            <input type="email" name="email" id="floating_email" className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-base-100 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer" placeholder=" " />
                            <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-primary  peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email address</label>
                        </div>
                        <button type="submit" className="btn1">Submit</button>
                        <SweetAlert2 {...swalProps} />
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Newsletter;