import React, { useContext } from 'react';
import { Link } from 'react-router';
import { ContextData } from '../../Provider/AuthProvider';
import { Helmet } from 'react-helmet';

const ForgotPassword = () => {

    const { handleForgotPassword } = useContext(ContextData);

    const handleForgot = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        handleForgotPassword(email);
    }

    return (
        <div className='py-8 md:py-12 lg:py-16 xl:py-20 max-sm:px-3'>
            <Helmet>
                <title>Forgot Password</title>
            </Helmet>
            <div className='max-w-lg mx-auto bg-base-200 p-6 md:p-10 rounded-2xl'>
                <h3 className='pb-4 md:pb-6 text-primary'>Forgot Password</h3>
                <form onSubmit={handleForgot}>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="email" name="email" id="floating_email" className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-base-100 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer" placeholder=" "/>
                        <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-primary  peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email address</label>
                    </div>
                    <div className='flex justify-between items-center'>
                        <button type="submit" className="btn1">Submit</button>
                        <Link target='_blank' to={"https://mail.google.com/"} className='btn2'>Reset</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;