import React, { useState, useMemo } from 'react';
import PortfolioHero from '../components/portfolio/PortfolioHero';
import PortfolioFilters from '../components/portfolio/PortfolioFilters';
import ProjectCard from '../components/portfolio/ProjectCard';
import ProjectDetailModal from '../components/portfolio/ProjectDetailModal';
import PortfolioCTA from '../components/portfolio/PortfolioCTA';
import Footer from '../components/Footer';

// Mock Data
const categories = ['Semua', 'E-commerce', 'Corporate', 'Landing Page', 'Custom App'];
const industries = ['F&B', 'Fashion', 'Teknologi', 'Kesehatan'];

const projectsData = [
    {
        id: 1,
        title: "Luxe Mode Shop",
        category: "E-Commerce",
        industry: "Fashion",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGXw6HvBaU_wBa_LE0J7b-sQtA9MtEIGalGAIvoai4PFxAhKlmKNDyn4BsGFdogNgAYcAPzVNbaiWosgHJZNVDr4brD_jIqlL6VIyRAGnfrwD3B5BuyeM7fTafW29xDKUqo7StHxzjvBrJH2IoEjpGsHndy11SCEmxfhfNPHAYOVqGR77QEfv9sxyFQKpirQup0o27VYBPjN1-I4UVP-kB1c21GEPC65Sw8Bjtvkryi9Z3VxqhQAQcAtOedzSsGCzw71l-9bzfO1s",
        tech: ["Shopify", "Liquid", "React"],
        challenge: "Klien membutuhkan platform e-commerce yang mampu menangani flash sale dengan traffic tinggi (>50k user serentak) sekaligus memberikan pengalaman 'Virtual Try-On' yang seamless di mobile web.",
        solution: "Kami mengimplementasikan arsitektur headless commerce untuk performa maksimal. Fitur Virtual Try-On dibangun menggunakan WebGL yang ringan, memungkinkan user mencoba produk via kamera smartphone tanpa install aplikasi.",
        date: "Selesai: Desember 2023"
    },
    {
        id: 2,
        title: "Innovate Tech Global",
        category: "Corporate",
        industry: "Teknologi",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr_s-2U68RiSEujBoiJiGYmiF6phgfwzNhiO8bAswY2sGShyVqO4JtQYps3D5__q-LOq8q7OzzygIf4ElhP7ZUGRAOPHQhtpyvTv1k0AwpOODEaVthJ7mx4yqVCoFLd6uI1YxFMVpeaP3wA7B1k5NxPXnQwZqsJIi1lWP-G4LucoIUp2JVFp79ps5ZYI0dez3HMlQW3iVmCWJLjXSJNGXIYjRBF5BggvyUZsnPJG7wgAuteLVvlLlVu4TN6y3ytPFf9uysI_hrH7w",
        tech: ["Next.js", "Tailwind"],
        challenge: "Perusahaan teknologi global membutuhkan website korporat yang mencerminkan identitas futuristik mereka dengan performa SEO tinggi di berbagai region.",
        solution: "Dibangun dengan Next.js untuk SSR dan SEO maksimal. Multilingual support diimplementasikan secara native. Desain menggunakan aset 3D interaktif yang dioptimalkan.",
        date: "Selesai: Januari 2024"
    },
    {
        id: 3,
        title: "MediCare Portal",
        category: "Custom App",
        industry: "Kesehatan",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnQ_FVxt_fDIQvUqvb905UcvfgM0QtvVqnJHAZV4lzKbaclhyyrsGjafyxOjUcJ0shUjJXCw6XlX-BAGq53tAmynMrjzWrhIJwdNy3EKJ6jOP2Cf9uc-3tZGkAZS6LWi3S6gamuLpYGuKSGJApekMAIxHdx7mOnQJPHXzqLk1GnxggJj8XoDaoYNvDake0z2ICeT-BLw5WKgQEMZBdARTd1BvLW_8DQZHXk1qdLOWJR4mNp0qW1B-dKojCY4t3Lo4UX12mDjj-sW4",
        tech: ["Vue.js", "Laravel"],
        challenge: "Rumah sakit membutuhkan portal pasien yang aman, compliant dengan regulasi data kesehatan, dan mudah digunakan oleh berbagai kalangan usia.",
        solution: "Pengembangan mengutamakan keamanan data dengan enkripsi end-to-end. UI/UX dirancang dengan prinsip aksesibilitas (WCAG) yang ketat.",
        date: "Selesai: November 2023"
    },
    {
        id: 4,
        title: "Burger Bro's Launch",
        category: "Landing Page",
        industry: "F&B",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6L0x-PndFJw7kLnqxv0QADocv_bsZemGuZZVzXDODsyhal60L8rgyAVdFH5jPFZfNYDQta2VJMFSmSdwszPxPEhsXzvBTg-di7UlWCAMD-BsutrpIDzn83P-BAGQEvAuyKx07fLV0bQ3ppYNl6x-ojXNDRWGfaTh3x1Yylzz1dulJaw9bfL7XJkojZhUfYnUA4OsuYxQ9u0Bc7PE5rarEE2G6n90eVtR4ZOLbOfGuySRZWgLuqEYuVPZ5bki9zJFl8pB8EyMW3NQ",
        tech: ["React", "Firebase"],
        challenge: "Brand F&B baru membutuhkan landing page yang 'appetizing' dan terintegrasi dengan sistem pemesanan delivery pihak ketiga.",
        solution: "Desain visual-heavy dengan fotografi makanan berkualitas tinggi. Integrasi API custom untuk sinkronisasi menu dan status outlet real-time.",
        date: "Selesai: Februari 2024"
    },
    {
        id: 5,
        title: "FarmFresh Delivery",
        category: "E-Commerce",
        industry: "F&B",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRkw4vEZFtxxVJ2V5JzfaNOG4pyigY8QEL3Cct5f4sVLPu8qGPgqf7dYNqmc5hRi5f3OzV_Ma4WPdMuLFqlhXHRUaM9T2ASWQ-VKH5ORxc0OgmYsNoe82yx0f0L-J0zAA7nqaIzkqG75XH2DI6mYQXIVMEvkktFxhMEZAfEjZiJEctvte5C8FeIjWDqIe-NG-5Hz99G2u6OHhdN-oBtlkmQnDjosAxTojWvauvAe7o5s29t9VgGc3UyyLWbKkbkZe-6B_wCJMpp-Y",
        tech: ["PWA", "Stripe"],
        challenge: "Startup grocery delivery membutuhkan platform yang cepat diakses di mobile dengan fitur subscription box.",
        solution: "Dibangun sebagai PWA untuk pengalaman native-app like. Sistem langganan kompleks di-handle dengan Stripe Billing.",
        date: "Selesai: Maret 2024"
    },
    {
        id: 6,
        title: "SaaS Dashboard Kit",
        category: "Custom App",
        industry: "Teknologi",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDH-YMOEiN_1KW2OJD-CgKr7Y45DpvWloMeaxugsEwUkHeHCkCUApNtm6UmTJ3i3X6NLmsvflNsM91XAwkI9x-6Z_un2AYIPNZZb4_FURn4Mvd0yWJU0zDf7b6DjoLMUXSLRwA2NqNjQhRVGaMKo5ITofn1La_18hRWhI_aBJuxsu031YIQyf6UYGzT3EHbMvED-mKB6pBpg86HQW7m3VOccs92sWlUTreuH8m052i1f4jONH17Y6_Uucm6egqTt21_VI1dSddY6G4",
        tech: ["React", "TypeScript"],
        challenge: "Kebutuhan akan template dashboard admin yang modular, accessible, dan support dark mode untuk developer lain.",
        solution: "Mengembangkan library komponen yang reusable dengan dokumentasi lengkap. Strict TypeScript typing untuk reliability.",
        date: "Selesai: April 2024"
    }
];

const PortfolioPage = () => {
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [activeIndustry, setActiveIndustry] = useState(null); // Optional: can be null meaning 'All Industries' effectively, or add 'Semua' to industries list
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects = useMemo(() => {
        return projectsData.filter(project => {
            const categoryMatch = activeCategory === 'Semua' || project.category === activeCategory;
            const industryMatch = !activeIndustry || project.industry === activeIndustry; // If activeIndustry is null, ignore industry filter
            return categoryMatch && industryMatch;
        });
    }, [activeCategory, activeIndustry]);

    // Update industries to include 'Semua' logic if desired in UI, but here we just toggle
    // For specific UI behavior:
    // If clicking an industry, it becomes active. If clicking again, maybe toggle off? 
    // The design implies single selection for industry too. Let's make it toggleable for better UX.

    const handleIndustryClick = (industry) => {
        if (activeIndustry === industry) {
            setActiveIndustry(null);
        } else {
            setActiveIndustry(industry);
        }
    };

    return (
        <>
            <main className="flex-grow bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
                <PortfolioHero />
                <PortfolioFilters
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    activeIndustry={activeIndustry}
                    setActiveIndustry={handleIndustryClick}
                    categories={categories}
                    industries={industries}
                />

                <section className="pb-20 px-4 md:px-10 flex justify-center">
                    <div className="w-full max-w-[1200px]">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProjects.map(project => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                    onOpenModal={setSelectedProject}
                                />
                            ))}
                        </div>
                        {filteredProjects.length === 0 && (
                            <div className="text-center py-20 text-slate-500">
                                Tidak ada proyek yang ditemukan untuk filter ini.
                            </div>
                        )}

                        {/* Pagination Placeholder as per HTML */}
                        <div className="py-12 flex justify-center animate-fade-up">
                            <div className="flex items-center justify-center gap-2">
                                <button className="flex size-10 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors">
                                    <span className="material-symbols-outlined">chevron_left</span>
                                </button>
                                <button className="text-sm font-bold flex size-10 items-center justify-center text-white rounded-lg bg-primary shadow-lg shadow-primary/30">1</button>
                                <button className="text-sm font-medium flex size-10 items-center justify-center text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">2</button>
                                <button className="text-sm font-medium flex size-10 items-center justify-center text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">3</button>
                                <span className="text-sm font-medium flex size-10 items-center justify-center text-slate-400 dark:text-slate-500 rounded-lg">...</span>
                                <button className="flex size-10 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors">
                                    <span className="material-symbols-outlined">chevron_right</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <PortfolioCTA />
            </main>
            <Footer />
            <ProjectDetailModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </>
    );
};

export default PortfolioPage;
