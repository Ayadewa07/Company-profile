import React from 'react';
import AboutHero from '../components/about/AboutHero';
import StatsSection from '../components/about/StatsSection';
import VisionMission from '../components/about/VisionMission';
import TechStack from '../components/about/TechStack';
import AboutCTA from '../components/about/AboutCTA';
import Footer from '../components/Footer';

const AboutPage = () => {
    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
            <main className="flex-grow">
                <AboutHero />
                <StatsSection />
                <VisionMission />
                <TechStack />
                <AboutCTA />
            </main>
            <Footer />
        </div>
    );
};

export default AboutPage;
