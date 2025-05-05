import React from 'react';
import Hero from '../component/Hero/Hero';
import HowItWorks from '../component/HowItWorks/HowItWorks';
import TopCompanies from '../component/TopCompanies/TopCompanies';
// import { useContext } from 'react';
// import { AuthContext } from '../main';
// import { ContextData } from '../Provider/AuthProvider';
import Counter from '../component/Counter/Counter';
import Newsletter from '../component/Newsletter/Newsletter';
import { Helmet } from 'react-helmet';
import { motion, useScroll, useSpring } from "framer-motion";


const Home = () => {
    // const {a} = useContext(AuthContext)
    // console.log(a);
    // const {b} = useContext(ContextData);
    // console.log(b);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const sectionAnimation = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
    };


    return (
        <>
            <motion.div
                style={{
                    scaleX,
                    transformOrigin: "left",
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "4px",
                    backgroundColor: "#a313f2",
                    zIndex: 100
                }}
            />

            <Helmet>
                <title>Home</title>
            </Helmet>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                variants={sectionAnimation}
            >
                <Hero />
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                variants={sectionAnimation}
            >
                <HowItWorks />
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                variants={sectionAnimation}
            >
                <TopCompanies />
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                variants={sectionAnimation}
            >
                <Counter />
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                variants={sectionAnimation}
            >
                <Newsletter />
            </motion.div>
        </>
    );
};

export default Home;