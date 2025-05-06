import React from 'react';
import { BiFileFind } from 'react-icons/bi';
import aboutImg from '../../assets/images/about.jpg'

const About = () => {
    return (
        <div className='md:text-center py-8 md:py-12 lg:py-16 xl:py-20'>
            <div className='container-box'>
                <div className='md:max-w-3xl mx-auto'>
                    <img className='mb-5 mx-auto' src={aboutImg} alt="" />
                    <h2 className='pb-2 md:pb-3 lg:pb-5'>About Us</h2>
                    <p className='pb-3'>At JOB Portal, our mission is simple — to help individuals find their dream jobs while enabling companies to discover top talent with ease. We believe in transforming the job search experience through technology, guidance, and innovation.</p>
                    <p className='pb-3'>Founded in 2025, JOB Portal has been committed to bridging the gap between skilled professionals and promising job opportunities across every industry and location. Whether you're just starting your career or seeking your next big move, we’re here to support your journey.</p>
                    <h2 className='py-2 md:py-3 lg:py-5'>Why Choose Us?</h2>
                    <ul className='font-bold space-y-3'>
                        <li><span className='relative inline-block pl-6'><BiFileFind className='absolute top-[4px] left-0' />Thousands of job listings updated daily</span></li>
                        <li><span className='relative pl-6 inline-block'><BiFileFind className='absolute top-[4px] left-0' />Personalized recommendations based on your profile</span></li>
                        <li><span className='relative pl-6 inline-block'><BiFileFind className='absolute top-[4px] left-0' />Seamless application process</span></li>
                        <li><span className='relative pl-6 inline-block'><BiFileFind className='absolute top-[4px] left-0' />Career-building tools and resources</span></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default About;