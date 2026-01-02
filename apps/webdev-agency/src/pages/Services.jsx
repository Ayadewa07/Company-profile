import React from 'react';
import ServiceHero from '../components/services/ServiceHero';
import Pricing from '../components/services/Pricing';
import FeatureComparison from '../components/services/FeatureComparison';
import FeatureDetails from '../components/services/FeatureDetails';
import Workflow from '../components/services/Workflow';
import ServiceCTA from '../components/services/ServiceCTA';
import Footer from '../components/Footer';

const ServicesPage = () => {
    return (
        <>
            <main className="flex-1">
                <ServiceHero />
                <Pricing />
                <FeatureComparison />
                <FeatureDetails />
                <Workflow />
                <ServiceCTA />
            </main>
            <Footer />
        </>
    );
};

export default ServicesPage;
