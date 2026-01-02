import React from 'react';

const Portfolio = () => {
    const projects = [
        {
            category: 'E-Commerce',
            title: 'Fashion Brand Store',
            desc: 'Redesign toko online fashion dengan integrasi payment gateway dan fitur wishlist.',
            img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
            delay: '100'
        },
        {
            category: 'Company Profile',
            title: 'Tech Solutions Inc.',
            desc: 'Website korporat modern dengan animasi interaktif untuk perusahaan teknologi.',
            img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
            delay: '200'
        },
        {
            category: 'Web App',
            title: 'Hospital Management',
            desc: 'Sistem manajemen rumah sakit terintegrasi untuk booking dan rekam medis.',
            img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
            delay: '300'
        },
        {
            category: 'E-Commerce',
            title: 'Organic Food Market',
            desc: 'Marketplace makanan organik segar dengan fitur subscription box.',
            img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
            delay: '100'
        },
        {
            category: 'Company Profile',
            title: 'Architecture Studio',
            desc: 'Portofolio arsitek minimalis dengan galeri foto full-screen.',
            img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800',
            delay: '200'
        },
        {
            category: 'Web App',
            title: 'Learning Management',
            desc: 'Platform belajar online dengan kelas live dan sertifikat digital.',
            img: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800',
            delay: '300'
        }
    ];

    return (
        <section className="px-4 py-24 bg-white dark:bg-[#101922]">
            <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 animate-fade-up">
                    <div className="max-w-xl">
                        <h2 className="text-primary text-sm font-bold uppercase tracking-wider mb-2">Karya Terbaik</h2>
                        <h3 className="text-[#111418] dark:text-white text-3xl font-bold leading-tight">Portofolio Pilihan</h3>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div key={index} className={`group relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-[4/3] cursor-pointer animate-fade-up animation-delay-${project.delay}`}>
                            <img alt={`Project ${index + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={project.img} />
                            <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm">
                                <span className="text-xs font-bold text-white/80 uppercase tracking-widest mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{project.category}</span>
                                <h4 className="text-white font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{project.title}</h4>
                                <p className="text-white/80 text-sm mt-3 line-clamp-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{project.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
