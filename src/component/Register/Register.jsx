import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import { ContextData } from '../../Provider/AuthProvider';
import { Helmet } from 'react-helmet';


const Register = () => {

    const navigate = useNavigate();
    const { handleSignUp } = useContext(ContextData);

    const handleRegister = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photourl = e.target.photourl.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const confirm_password = e.target.confirm_password.value;
        const termcheck = e.target.termcheck.checked;


        handleSignUp(name, photourl, email, password, confirm_password, termcheck, navigate);

    }


    return (
        <div className='py-8 md:py-12 lg:py-16 xl:py-20 max-sm:px-3'>
            <Helmet>
                <title>Register</title>
            </Helmet>
            <div className='max-w-lg mx-auto bg-base-200 p-6 md:p-10 rounded-2xl'>
                <h3 className='pb-4 md:pb-6 text-primary'>Registration Form</h3>
                <form onSubmit={handleRegister}>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="text" name="name" id="floating_first_name" className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-base-100 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer" placeholder=" " />
                        <label htmlFor="floating_first_name" className="peer-focus:font-medium absolute text-sm  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-primary  peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Name</label>
                    </div>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="text" name="photourl" id="floating_photourl" className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-base-100 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer" placeholder=" "/>
                        <label htmlFor="floating_photourl" className="peer-focus:font-medium absolute text-sm  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-primary  peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Photo URL</label>
                    </div>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="email" name="email" id="floating_email" className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-base-100 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer" placeholder=" "/>
                        <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-primary  peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email address</label>
                    </div>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="password" name="password" id="floating_password" className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-base-100 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer" placeholder=" "/>
                        <label htmlFor="floating_password" className="peer-focus:font-medium absolute text-sm  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-primary  peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
                    </div>
                    <div className="relative z-0 w-full mb-5 group">
                        <input type="password" name="confirm_password" id="floating_repeat_password" className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-base-100 appearance-none focus:outline-none focus:ring-0 focus:border-primary peer" placeholder=" "/>
                        <label htmlFor="floating_repeat_password" className="peer-focus:font-medium absolute text-sm  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-primary  peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Confirm password</label>
                    </div>
                    <div className="flex items-center mb-5">
                        <input id="international-shipping-disabled" type="checkbox" name='termcheck' value="" className="w-4 h-4 border-base-100 rounded-sm  focus:ring-3 focus:ring-transparent cursor-pointer" />
                        <label htmlFor="international-shipping-disabled" className="ms-2 text-sm font-medium cursor-pointer">
                            I agree to the <Link className='underline hover:no-underline' to={"/terms-conditions"}>terms and conditions</Link>.</label>
                    </div>
                    <button type="submit" className="btn1 mb-5">Submit</button>
                    <p>Already have an Account? <Link className='underline hover:no-underline' to={"/login"}>Login Now</Link></p>
                </form>
                {/* <div className='my-10 relative border-0 border-t-2 border-primary'>
                    <p className='absolute left-1/2 -translate-x-1/2 -top-[13px] bg-primary px-2 text-white rounded-[4px]'>or</p>
                </div>
                <div className='flex justify-between flex-wrap gap-3'>
                    <button className="btn bg-white text-black border-[#e5e5e5] w-full">
                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                        Login with Google
                    </button>
                    <button className="btn bg-black text-white border-black w-full">
                        <svg aria-label="GitHub logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="white" d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"></path></svg>
                        Login with GitHub
                    </button>
                </div> */}
            </div>
        </div>
    );
};

export default Register;