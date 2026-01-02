import React from 'react';

const AboutHero = () => {
    return (
        <section className="flex flex-col px-4 py-10 sm:px-10 lg:px-40 justify-center animate-fade-up">
            <div className="mx-auto w-full max-w-[960px]">
                <div className="@container">
                    <div className="flex flex-col-reverse gap-6 py-10 @[864px]:flex-row @[864px]:items-center">
                        <div className="flex flex-col gap-6 flex-1 @[864px]:justify-center">
                            <div className="flex flex-col gap-2 text-left">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">Tentang Kami</span>
                                </div>
                                <h1 className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">
                                    Mitra Digital Terpercaya untuk Pertumbuhan Bisnis Anda
                                </h1>
                                <p className="text-[#111418] dark:text-gray-300 text-base font-normal leading-relaxed mt-2">
                                    Kami bukan sekadar menulis kode, kami membangun pengalaman digital yang memperkuat kredibilitas dan memperluas jangkauan bisnis Anda. Tim kami berdedikasi untuk inovasi.
                                </p>
                            </div>

                        </div>
                        <div className="w-full flex-1 aspect-video rounded-xl overflow-hidden shadow-2xl relative group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10"></div>
                            <div className="w-full h-full bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" data-alt="Collaborative team of developers working together in a modern open office space" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDVUZ2-a6V28n8ekJxJKPGZE_OZ5e7hv9fRUogSbGtQ1yju8OWLDjx-OpZ830DbujijcNAdGF_Vh8kVcXjd_9ro_CZoVOCB3FQdw8xXXRYVypPHMB4jIojuW_XYW2iKaRHGcd73wtfkdz7ebJ_cwydjaUsUZjhuAlUy45yIB2xXy70sptfjS1dGaz71jGup6mBj6ST82ZXS84ta6Objz5MQ8h0EKWcK0nQdkVIqADjhXJTGpN4qxAZeI6iYEJ6OIjUi--sRw3cTLPs")` }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutHero;
