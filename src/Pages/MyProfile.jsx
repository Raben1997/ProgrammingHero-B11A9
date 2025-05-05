import React, { useContext } from 'react';
import { ContextData } from '../Provider/AuthProvider';
import { Link } from 'react-router';
import { Helmet } from 'react-helmet';

const MyProfile = () => {

    const { user } = useContext(ContextData);
    const { displayName, email, photoURL, emailVerified, metadata } = user;


    return (
        <div className='py-8 md:py-12 lg:py-16 xl:py-20 bg-base-200'>
            <Helmet>
                <title>My Profile</title>
            </Helmet>
            <div className='container-box'>
                <div className='max-w-xl mx-auto bg-base-200 p-6 md:p-10 rounded-2xl'>
                    <img className='w-[120px] h-[120px] object-cover mb-4 border border-base-100 rounded-lg' src={photoURL} alt="" />
                    <h3 className='pb-1 md:pb-2 lg:pb-3'>Name : {displayName}</h3>
                    <p className='pb-2'>Email : {email}</p>
                    <p className='pb-2'>Email Verified : {emailVerified?"Verified":"Not Verified"}</p>
                    <p className='pb-2'>Creation Time : {metadata.creationTime}</p>
                    <Link className="btn1 mt-2 md:mt-4 lg:mt-6" to={"/edit-profile"}>Edit</Link>
                </div>
            </div>
        </div>
    );
};

export default MyProfile;