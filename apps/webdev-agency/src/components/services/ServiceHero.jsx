import React from 'react';

const ServiceHero = () => {
    return (
        <section className="px-4 md:px-10 py-10 flex justify-center">
            <div className="w-full max-w-[1200px]">
                <div className="relative overflow-hidden rounded-2xl bg-cover bg-center bg-no-repeat min-h-[450px] flex flex-col items-center justify-center text-center p-8 gap-6 shadow-xl animate-fade-in-up"
                    style={{ backgroundImage: `linear-gradient(rgba(19, 127, 236, 0.85) 0%, rgba(16, 25, 34, 0.9) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuD3Dk83mA1LY8NdHSZizvX18rMP02rogcL_H3ENJz3splrPEHekjPtCVNmSYXfhrsw_SHhYTLIYqlqzmCihFJ8bTmXnWjm4GGh8QtVNvr20_HzeCD5WDZIizmxfynIFNEZX7uaFqT1lS_TR-SAep_Vz29q0u8LExH0PTEj3pgetgQVrcy4fGxiDZ90hj9mzt32DwK9Zzbps9HTId3JM48AwiX49sEKocM5RiL2uIwNvXM6apxTwov1RVqg2iYmF4GwNP-0XsuFuvmA")` }}>
                    <div className="flex flex-col gap-4 max-w-2xl">
                        <span className="text-white/80 text-sm font-bold tracking-widest uppercase bg-white/10 px-4 py-1 rounded-full w-fit mx-auto backdrop-blur-sm border border-white/20">Pricing & Plans</span>
                        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                            Solusi Website Profesional untuk Bisnis Anda
                        </h1>
                        <p className="text-white/90 text-lg font-normal leading-relaxed font-body max-w-xl mx-auto">
                            Transparansi harga tanpa biaya tersembunyi. Pilih paket yang sesuai dengan skala bisnis Anda dan mulai online hari ini.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-4 justify-center mt-2">
                        <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-white text-primary text-base font-bold hover:bg-gray-50 hover:scale-105 transition-all shadow-lg">
                            Lihat Pilihan Paket
                        </button>
                        <a href="https://wa.me/6285755812348" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded-lg h-12 px-8 bg-transparent border-2 border-white/30 text-white text-base font-bold hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm">
                            Konsultasi Gratis
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceHero;
