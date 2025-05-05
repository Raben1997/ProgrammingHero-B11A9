import React from 'react';
import { IoIosCreate, IoIosNotifications } from "react-icons/io";
import { AiOutlineFileSearch } from "react-icons/ai";
import { PiHandTapFill } from "react-icons/pi";
const HowItWorks = () => {
    return (


        <div className='py-8 md:py-12 lg:py-16 xl:py-20 container-box'>
            <h2 className='pb-4 md:pb-6 lg:pb-8 text-center'>How It Works</h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
                <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm relative">
                    <span className='font-bold text-base-200 text-4xl md:text-6xl lg:text-8xl absolute right-0 top-0 mt-3 mr-3'>1</span>
                    <IoIosCreate size={80} className='mb-5' />
                    <h4 className="pb-2 md:pb-3 lg:pb-4 text-primary">Create an Account</h4>
                    <p className="text-gray-500">Sign up with your name, email, and password. Build your profile by adding your skills, interests, and preferred job categories.</p>
                </div>
                <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm relative">
                    <span className='font-bold text-base-200 text-4xl md:text-6xl lg:text-8xl absolute right-0 top-0 mt-3 mr-3'>2</span>
                    <AiOutlineFileSearch size={80} className='mb-5' />
                    <h4 className="pb-2 md:pb-3 lg:pb-4 text-primary">Search for Jobs</h4>
                    <p className="text-gray-500">Use filters like location, category, experience level, and job type to find the opportunities that match your profile.</p>
                </div>
                <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm relative">
                    <span className='font-bold text-base-200 text-4xl md:text-6xl lg:text-8xl absolute right-0 top-0 mt-3 mr-3'>3</span>
                    <PiHandTapFill size={80} className='mb-5' />
                    <h4 className="pb-2 md:pb-3 lg:pb-4 text-primary">Apply Easily</h4>
                    <p className="text-gray-500">Apply to your chosen jobs directly from the platform or through the company’s application link – quickly and hassle-free.</p>
                </div>
                <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm relative">
                    <span className='font-bold text-base-200 text-4xl md:text-6xl lg:text-8xl absolute right-0 top-0 mt-3 mr-3'>4</span>
                    <IoIosNotifications size={80} className='mb-5' />
                    <h4 className="pb-2 md:pb-3 lg:pb-4 text-primary">Get Notified & Stay Updated</h4>
                    <p className="text-gray-500">Receive instant notifications when new jobs matching your preferences are posted. Follow jobs and companies for regular updates.</p>
                </div>
            </div>
        </div>

    );
};

export default HowItWorks;