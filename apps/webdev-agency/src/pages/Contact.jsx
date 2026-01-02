import React, { useState, useMemo } from 'react';
import StepProgress from '../components/contact/StepProgress';
import ProjectType from '../components/contact/ProjectType';
import Features from '../components/contact/Features';
import BudgetTimeline from '../components/contact/BudgetTimeline';
import PersonalData from '../components/contact/PersonalData';
import OrderSummary from '../components/contact/OrderSummary';
import ContactInfo from '../components/contact/ContactInfo';
import FloatingWhatsApp from '../components/contact/FloatingWhatsApp';
import Footer from '../components/Footer';

const ContactPage = () => {
    const [selectedType, setSelectedType] = useState('corporate');
    const [selectedFeatures, setSelectedFeatures] = useState([]);
    const [budgetRange, setBudgetRange] = useState(2); // Default to Medium
    const [timeline, setTimeline] = useState('1 - 2 Bulan');

    // Pricing Logic
    const basePrices = {
        'corporate': 5000000,
        'ecommerce': 8000000,
        'landing': 3000000,
        'custom': 10000000
    };

    const featurePrices = {
        'seo': 1500000,
        'cms': 1500000,
        'multilang': 2500000,
        'payment': 2500000,
        'chat': 500000,
        'analytics': 750000
    };

    const totalPrice = useMemo(() => {
        let total = basePrices[selectedType] || 0;
        selectedFeatures.forEach(feature => {
            total += (featurePrices[feature] || 0);
        });
        return total;
    }, [selectedType, selectedFeatures]);

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white transition-colors duration-200">
            <main className="layout-container flex h-full grow flex-col py-8 px-4 sm:px-8 lg:px-20 xl:px-40">
                <StepProgress />

                <div className="flex flex-col lg:flex-row gap-8 max-w-[1280px] mx-auto w-full">
                    <div className="flex-1 flex flex-col gap-6">
                        <div className="flex flex-col gap-3 pb-2 reveal-element delay-200">
                            <h1 className="text-4xl font-black leading-tight tracking-[-0.033em]">Mulai Proyek Website Anda</h1>
                            <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">
                                Isi formulir penawaran interaktif di bawah ini untuk mendapatkan estimasi harga real-time sesuai kebutuhan bisnis Anda.
                            </p>
                        </div>

                        <ProjectType selectedType={selectedType} onChange={setSelectedType} />
                        <Features selectedFeatures={selectedFeatures} onChange={setSelectedFeatures} />
                        <BudgetTimeline
                            budgetRange={budgetRange}
                            setBudgetRange={setBudgetRange}
                            timeline={timeline}
                            setTimeline={setTimeline}
                        />
                        <PersonalData />

                    </div>

                    <OrderSummary
                        type={selectedType}
                        features={selectedFeatures}
                        timeline={timeline}
                        totalPrice={totalPrice}
                    />
                </div>

                <ContactInfo />
            </main>

            <Footer />
            <FloatingWhatsApp />
        </div>
    );
};

export default ContactPage;
