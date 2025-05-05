import React from 'react';
import { Link } from 'react-router';
import { FaFacebookF, FaGithub, FaWhatsapp } from "react-icons/fa";

const Social = () => {
    return (
        <div>
            <ul className='flex gap-4 mt-5'>
                <li><Link target='_blank' to={"https://www.facebook.com/raben.haldar.1997/"} className='hover:text-primary'><FaFacebookF /></Link></li>
                <li><Link target='_blank' to={"https://wa.link/o2gdr3"}  className='hover:text-primary'><FaWhatsapp /></Link></li>
                <li><Link target='_blank' to={"https://github.com/Raben1997"}  className='hover:text-primary'><FaGithub /></Link></li>
            </ul>
        </div>
    );
};

export default Social;