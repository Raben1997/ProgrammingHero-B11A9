import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import logo from '../../assets/images/logo.png';
import { ContextData } from '../../Provider/AuthProvider';


export const links = <>
    <li><NavLink to={"/"}>Home</NavLink></li>
    <li><NavLink to={"/about-us"}>About Us</NavLink></li>
</>;


const Navbar = () => {

    const navigate = useNavigate();

    const { handleSignOut, user } = useContext(ContextData);

    const handleLogout = () => {
        handleSignOut(navigate);
    }

    return (
        <header className='bg-base-100 py-2'>
            <div className='container-box'>
                <div className="navbar !p-0">
                    <div className="flex-1">
                        <img className='max-w-14 md:max-w-20' src={logo} alt="" />
                    </div>
                    <div className="flex gap-2 items-center">
                        <div className="navbar-center hidden lg:flex">
                            <ul className="menu menu-horizontal px-1 lg:gap-x-2">
                                {links}
                            </ul>
                        </div>
                        {
                            user ? <>
                                <ul className="menu menu-horizontal px-1 lg:gap-x-2">
                                    {/* <li><NavLink to={"/my-profile"}>My Profile</NavLink></li> */}
                                    <li><a onClick={handleLogout}>Logout</a></li>
                                </ul>
                                <div onClick={() => navigate("/my-profile")}  className="w-10 h-10 rounded-full overflow-hidden cursor-pointer">
                                    <img className='w-full h-full object-cover' alt="Profile Image" src={user.photoURL} />
                                </div>
                                {/* <div className="dropdown dropdown-end">
                                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar border-0">
                                        <div className="w-10 rounded-full">
                                            <img
                                                alt="Profile Image"
                                                src={user.photoURL} />
                                        </div>
                                    </div>
                                    <ul
                                        tabIndex={0}
                                        className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow bg-primary text-white">
                                        <li><NavLink to={"/my-profile"}>My Profile</NavLink></li>
                                        <li><a onClick={handleLogout}>Logout</a></li>
                                    </ul>
                                </div> */}
                            </> : <>
                                <ul className="menu menu-horizontal px-1 lg:gap-x-2">
                                    <li><NavLink to={"/login"}>Login</NavLink></li>
                                    <li><NavLink to={"/register"}>Register</NavLink></li>
                                </ul>
                            </>
                        }
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden !p-0 !bg-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow bg-primary text-white">
                                {links}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;