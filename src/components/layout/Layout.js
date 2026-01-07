import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ScrollProgress from '../shared/ScrollProgress';
import './Layout.css';

const Layout = () => {
    const location = useLocation();

    return (
        <div className="layout">
            <ScrollProgress />
            <Navbar />
            <main className="layout__main">
                <AnimatePresence mode="wait">
                    <Outlet key={location.pathname} />
                </AnimatePresence>
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
