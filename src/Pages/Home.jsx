import React from 'react';
import Hero from '../component/Hero/Hero';
import HowItWorks from '../component/HowItWorks/HowItWorks';
import TopCompanies from '../component/TopCompanies/TopCompanies';
// import { useContext } from 'react';
// import { AuthContext } from '../main';
import { ContextData } from '../Provider/AuthProvider';
import Counter from '../component/Counter/Counter';
import Newsletter from '../component/Newsletter/Newsletter';
import { Helmet } from 'react-helmet';

const Home = () => {
    // const {a} = useContext(AuthContext)
    // console.log(a);
    // const {b} = useContext(ContextData);
    // console.log(b);
    return (
        <>
            <Helmet>
                <title>Home</title>
            </Helmet>
            <Hero></Hero>
            <HowItWorks></HowItWorks>
            <TopCompanies></TopCompanies>
            <Counter></Counter>
            <Newsletter></Newsletter>
        </>
    );
};

export default Home;