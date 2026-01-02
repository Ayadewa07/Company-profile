import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-[#0f172a] pt-20 pb-10 px-4 border-t border-[#e5e7eb] dark:border-[#2a3441]">
            <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
                    <div className="flex flex-col gap-6 col-span-1 md:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-3 text-[#111418] dark:text-white">
                            <div className="size-8 flex items-center justify-center rounded-lg bg-primary text-white">
                                <span className="material-symbols-outlined text-xl">code</span>
                            </div>
                            <span className="text-xl font-bold">Kodeku</span>
                        </div>
                        <p className="text-[#637588] dark:text-gray-400 text-sm leading-relaxed">
                            Mitra teknologi terpercaya untuk transformasi digital bisnis Anda. Membangun masa depan digital, satu baris kode dalam satu waktu.
                        </p>
                        <div className="flex gap-4 mt-2">
                            <a className="size-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-white transition-all" href="#"><i className="material-symbols-outlined text-lg">public</i></a>
                            <a className="size-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-white transition-all" href="mailto:kodekustudio@gmail.com"><i className="material-symbols-outlined text-lg">mail</i></a>
                        </div>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h3 className="text-[#111418] dark:text-white font-bold text-base mb-2">Layanan</h3>
                        <span className="text-[#637588] dark:text-gray-400 text-sm">Web Development</span>
                        <span className="text-[#637588] dark:text-gray-400 text-sm">UI/UX Design</span>
                        <span className="text-[#637588] dark:text-gray-400 text-sm">SEO Optimization</span>
                        <span className="text-[#637588] dark:text-gray-400 text-sm">Mobile Apps</span>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h3 className="text-[#111418] dark:text-white font-bold text-base mb-2">Perusahaan</h3>
                        <Link className="text-[#637588] dark:text-gray-400 hover:text-primary text-sm transition-colors" to="/about">Tentang Kami</Link>
                        <Link className="text-[#637588] dark:text-gray-400 hover:text-primary text-sm transition-colors" to="/portfolio">Portofolio</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h3 className="text-[#111418] dark:text-white font-bold text-base mb-2">Hubungi Kami</h3>
                        <div className="flex flex-col gap-3">
                            <a href="mailto:kodekustudio@gmail.com" className="flex items-center gap-3 text-[#637588] dark:text-gray-400 text-sm hover:text-primary transition-colors w-fit">
                                <span className="material-symbols-outlined text-primary text-lg">mail</span>
                                <span>kodekustudio@gmail.com</span>
                            </a>
                            <a href="https://wa.me/6285755812348" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[#637588] dark:text-gray-400 text-sm hover:text-primary transition-colors w-fit">
                                <span className="material-symbols-outlined text-primary text-lg">call</span>
                                <span>+62 857 5581 2348</span>
                            </a>
                        </div>
                        <div className="flex items-center gap-3 text-[#637588] dark:text-gray-400 text-sm">
                            <span className="material-symbols-outlined text-primary text-lg">schedule</span>
                            <span>Mon - Fri: 09:00 - 18:00</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-[#e5e7eb] dark:border-[#2a3441] pt-8">
                    <p className="text-[#9aa2ac] text-sm">© 2024 Kodeku. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a className="text-[#9aa2ac] hover:text-primary transition-colors text-sm" href="#">Privacy Policy</a>
                        <a className="text-[#9aa2ac] hover:text-primary transition-colors text-sm" href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
