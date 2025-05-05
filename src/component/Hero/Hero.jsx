import React from 'react';
import bannerImg from '../../assets/images/banner.jpg'
import { BiFileFind } from "react-icons/bi";

const Hero = () => {
    return (
        <div className="hero bg-base-200 py-8 md:py-12 lg:py-16 xl:py-20">
            <div className="hero-content container-box flex-col lg:gap-10 lg:flex-row !p-0">
                <div>
                    <h1 className='pb-4 md:pb-6 lg:pb-8'>Find Your <span className='text-primary'> Dream Job</span> Today</h1>
                    <p>Discover thousands of exciting opportunities tailored to your skills and passion.
                        Apply with ease, get career tips from experts, and take the next step towards your future — all in one place.</p>
                    <ul className='font-bold mt-1 md:mt-3 lg:mt-4 space-y-3'>
                        <li className='relative pl-6'><BiFileFind className='absolute top-[4px] left-0' />Jobs in every category</li>
                        <li className='relative pl-6'><BiFileFind className='absolute top-[4px] left-0' />Easy and free application process</li>
                        <li className='relative pl-6'><BiFileFind className='absolute top-[4px] left-0' />Build your CV with expert guidance</li>
                        <li className='relative pl-6'><BiFileFind className='absolute top-[4px] left-0' />Daily job updates</li>
                    </ul>
                    <button className="btn1 mt-4 md:mt-6 lg:mt-8">Get Started</button>
                </div>
                <img
                    src={bannerImg}
                    className="max-w-lg max-md:max-w-full rounded-lg shadow-2xl"
                />
            </div>
        </div>
    );
};

export default Hero;