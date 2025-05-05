import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router';

const NotFound = () => {
    return (
        <div className='text-center py-8 md:py-12 lg:py-16 xl:py-20'>
            <Helmet>
                <title>Not Found</title>
            </Helmet>
            <h1 className='!text-[60px] md:!text-[80px]  text-error pb-4 md:pb-6 lg:pb-8'>404</h1>
            <h4 className='pb-4 md:pb-6 lg:pb-8'>Oops... Page Not Found</h4>
            <Link to={"/"} className='btn1 mt-4 md:mt-6 lg:mt-8'>Back To Home</Link>
        </div>
    );
};

export default NotFound;