import React from 'react';
import CountUp from 'react-countup';
import counterBanner from './../../assets/images/counterBanner.jpg';

const Counter = () => {
    return (
        <div style={{ backgroundImage: `url(${counterBanner})` }} className="py-8 md:py-12 lg:py-16 xl:py-20 bg-no-repeat bg-center bg-cover relative z-10 bg-fixed">
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className='container-box relative z-10'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-5 text-center'>
                    <div>
                        <CountUp className='text-white text-3xl md:text-6xl lg:text-7xl font-bold' end={10} suffix="+" />
                        <h6 className='text-white'>Our Companies</h6>
                    </div>
                    <div>
                        <CountUp className='text-white text-3xl md:text-6xl lg:text-7xl font-bold' end={50} suffix="+" />
                        <h6  className='text-white'>Available Jobs</h6>
                    </div>
                    <div>
                        <CountUp  className='text-white text-3xl md:text-6xl lg:text-7xl font-bold' end={30} suffix="+" />
                        <h6 className='text-white'>Applied Applications</h6>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Counter;