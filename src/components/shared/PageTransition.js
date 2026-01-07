import React from 'react';
import { motion } from 'framer-motion';
import './PageTransition.css';

const pageVariants = {
    initial: {
        opacity: 0,
        y: 20,
    },
    enter: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.6, 0.01, 0.05, 0.95],
            staggerChildren: 0.1,
        },
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: {
            duration: 0.4,
            ease: [0.6, 0.01, 0.05, 0.95],
        },
    },
};

const PageTransition = ({ children }) => {
    return (
        <motion.div
            className="page-transition"
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
        >
            {children}
        </motion.div>
    );
};

export default PageTransition;
export { pageVariants };
