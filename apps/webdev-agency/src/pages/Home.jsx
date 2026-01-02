import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <>
            <Header />
            <main className="flex flex-col grow">
                <Hero />
                <Stats />
                <Services />
                <Portfolio />
                <CTA />
            </main>
            <Footer />
        </>
    );
};

export default Home;
