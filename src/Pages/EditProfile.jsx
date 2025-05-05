import React, { useContext } from 'react';
import { ContextData } from '../Provider/AuthProvider';
import { useNavigate } from 'react-router';
import { Helmet } from 'react-helmet';

const EditProfile = () => {

    const navigate = useNavigate();
    const { handleUpdateProfile } = useContext(ContextData);
    const handleEdit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photourl = e.target.photourl.value;

        handleUpdateProfile(name, photourl, navigate)
    }
    return (
        <div className='py-8 md:py-12 lg:py-16 xl:py-20 max-sm:px-3'>
            <Helmet>
                <title>Edit Profile</title>
            </Helmet>
            <div className='max-w-lg mx-auto bg-base-200 p-6 md:p-10 rounded-2xl'>
                <h3 className='pb-4 md:pb-6 text-primary'>Edit Profile</h3>
                <form onSubmit={handleEdit}>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="text" name="name" id="floating_first_name" className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-base-100 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer" placeholder=" " />
                        <label htmlFor="floating_first_name" className="peer-focus:font-medium absolute text-sm  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-primary  peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Name</label>
                    </div>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="text" name="photourl" id="floating_photourl" className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-base-100 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer" placeholder=" " />
                        <label htmlFor="floating_photourl" className="peer-focus:font-medium absolute text-sm  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-primary  peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Photo URL</label>
                    </div>
                    <button type="submit" className="btn1 mb-5">Submit</button>
                </form>
            </div>
        </div>
    );
};

export default EditProfile;