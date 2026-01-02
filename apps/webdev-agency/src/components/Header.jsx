import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const headerClass = isScrolled
        ? "fixed top-0 left-0 w-full z-50 flex items-center justify-between whitespace-nowrap px-4 py-4 lg:px-10 transition-all duration-300 bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-md shadow-sm animate-fade-up"
        : "fixed top-0 left-0 w-full z-50 flex items-center justify-between whitespace-nowrap px-4 py-4 lg:px-10 transition-all duration-300 bg-transparent animate-fade-up";

    const textClass = isScrolled
        ? "text-[#111418] dark:text-white"
        : "text-white";

    return (
        <header className={headerClass}>
            <div className={`flex items-center gap-4 ${textClass}`}>
                <div className="size-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/30">
                    <span className="material-symbols-outlined text-[26px]">code</span>
                </div>
                <Link to="/" className={`text-xl font-bold leading-tight tracking-tight ${textClass}`}>Kodeku</Link>
            </div>
            <div className="hidden lg:flex flex-1 justify-end gap-10 items-center">
                <nav className="flex items-center gap-8">
                    <Link to="/services" className={`text-sm font-medium leading-normal hover:text-primary transition-colors relative group ${textClass}`}>
                        Layanan
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link to="/portfolio" className={`text-sm font-medium leading-normal hover:text-primary transition-colors relative group ${textClass}`}>
                        Portofolio
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link to="/about" className={`text-sm font-medium leading-normal hover:text-primary transition-colors relative group ${textClass}`}>
                        Tentang Kami
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <Link to="/contact" className={`text-sm font-medium leading-normal hover:text-primary transition-colors relative group ${textClass}`}>
                        Kontak
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                </nav>
                <a href="https://wa.me/6285755812348" target="_blank" rel="noopener noreferrer" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-11 px-6 bg-[#111418] dark:bg-white text-white dark:text-[#111418] text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 hover:scale-105 transition-all shadow-md">
                    <span className="truncate">Hubungi Kami</span>
                </a>
            </div>
            <button
                className={`lg:hidden p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors ${textClass}`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                <span className="material-symbols-outlined">menu</span>
            </button>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-white dark:bg-[#0f172a] shadow-lg lg:hidden flex flex-col p-4 gap-4 animate-fade-up">
                    <nav className="flex flex-col gap-4">
                        <Link to="/services" className="text-[#111418] dark:text-gray-300 text-sm font-medium hover:text-primary">
                            Layanan
                        </Link>
                        <Link to="/portfolio" className="text-[#111418] dark:text-gray-300 text-sm font-medium hover:text-primary">
                            Portofolio
                        </Link>
                        <Link to="/about" className="text-[#111418] dark:text-gray-300 text-sm font-medium hover:text-primary">
                            Tentang Kami
                        </Link>

                        <Link to="/contact" className="text-[#111418] dark:text-gray-300 text-sm font-medium hover:text-primary">
                            Kontak
                        </Link>
                    </nav>
                    <a href="https://wa.me/6285755812348" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center rounded-full h-11 px-6 bg-[#111418] dark:bg-white text-white dark:text-[#111418] text-sm font-bold hover:opacity-90 transition-all">
                        Hubungi Kami
                    </a>
                </div>
            )}
        </header>
    );
};

export default Header;
