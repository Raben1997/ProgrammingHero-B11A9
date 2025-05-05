import React from 'react';
import { Helmet } from 'react-helmet';


const SingleCompany = ({company}) => {
    // console.log(company);
    const {name,logo,location} = company;
    return (
        <div className='p-4 bg-base-200 border border-base-200 rounded-lg shadow-sm relative text-center'>
            <Helmet>
                <title>Company Details</title>
            </Helmet>
            <img className='w-[80px] h-[80px] rounded-full absolute -top-1/2 left-1/2 -translate-x-1/2 translate-y-1/2 border-1 border-black' src={logo} alt="" />
            <div className='mt-6'>
                <h5 className='pb-1 md:pb-2'>{name}</h5>
                <p>{location}</p>
                <button className='btn2 mt-3 md:mt-4 lg:mt-5'>Show Details</button>
            </div>
        </div>
    );
};

export default SingleCompany;