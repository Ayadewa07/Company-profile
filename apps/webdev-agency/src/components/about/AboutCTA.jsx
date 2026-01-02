import React from 'react';

const AboutCTA = () => {
    return (
        <section className="px-4 sm:px-10 lg:px-40 pb-20 pt-10 animate-fade-up">
            <div className="mx-auto w-full max-w-[960px]">
                <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-16 text-center text-white">
                    <div className="absolute inset-0 opacity-10" data-alt="Abstract dot pattern background" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                    <div className="relative z-10 flex flex-col items-center gap-6">
                        <h2 className="text-3xl font-bold md:text-4xl max-w-2xl">Siap Mewujudkan Ide Digital Anda?</h2>
                        <p className="text-lg text-blue-100 max-w-xl">Bergabunglah dengan ratusan klien yang telah mempercayakan transformasi digital mereka kepada DevStudio.</p>
                        <a href="https://wa.me/6285755812348" target="_blank" rel="noopener noreferrer" className="mt-4 flex min-w-[150px] cursor-pointer items-center justify-center rounded-lg h-12 px-8 bg-white text-primary text-base font-bold hover:bg-gray-100 transition-colors shadow-lg">
                            Mulai Konsultasi Gratis
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutCTA;
