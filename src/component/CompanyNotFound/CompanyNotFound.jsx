import React, { useEffect } from 'react';
import { Link } from 'react-router';

const CompanyNotFound = () => {
    useEffect(() => {
        document.title = "Company Details Not Found";
    }, []);
    return (
        <div className='text-center py-8 md:py-12 lg:py-16 xl:py-20'>
            <h1 className='!text-[60px] md:!text-[80px]  text-error pb-4 md:pb-6 lg:pb-8'>404</h1>
            <h4 className='pb-4 md:pb-6 lg:pb-8'>Oops... Company Details Page Not Found</h4>
            <Link to={"/"} className='btn1 mt-4 md:mt-6 lg:mt-8'>Back To Home</Link>
        </div>
    );
};

export default CompanyNotFound;