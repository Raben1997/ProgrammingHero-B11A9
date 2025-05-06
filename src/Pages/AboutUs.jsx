import React, { useEffect } from 'react';
import Navbar from '../component/Navbar/Navbar';
import Footer from '../component/Footer/Footer';
import About from '../component/About/About';

const AboutUs = () => {
    useEffect(() => {
        document.title = "About Us";
    }, []);
    return (
        <div>
            <Navbar></Navbar>
            <About></About>
            <Footer></Footer>
        </div>
    );
};

export default AboutUs;