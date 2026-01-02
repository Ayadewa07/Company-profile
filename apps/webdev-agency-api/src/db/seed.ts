import 'dotenv/config';
import { db } from '../config/database.js';
import {
    teamMembers,
    projectCategories,
    industries,
    technologies,
    projects,
    projectTechnologies,
    authors,
    blogCategories,
    blogPosts,
    servicePackages,
    packageFeatures,
    projectTypes,
    quoteFeatures,
    testimonials,
    companyStats,
    siteSettings,
} from './schema/index.js';

async function seed() {
    console.log('🌱 Seeding database...');

    // ==================== TEAM MEMBERS ====================
    console.log('Seeding team members...');
    await db.insert(teamMembers).values([
        {
            name: 'Budi Santoso',
            role: 'CEO & Founder',
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCguyUOLeb9_nykIUmzHgYwCn3BPAJHpfVvmbsnvidpRZwZkrQFaxP0FdguhrrEDXd8-eiXrST7MWeNjMvZE-S2KcBA97IVB15aOFSuQQyocjzY-OirmUJ3P-zWtueS_PlDQQxMB0DRXA4yM08pbwODD96cKAO0oyGk-fim7u6sNCJCNEjCmqTWuUAlQrVdRf3a3QXJhC9OnHLy2rZcliAIg4E5NGDXieAZwZlMi5KN3umgVHhfG2IKI9MX79GZVh_Malkkiifz0jU',
            bio: 'Visioner dengan 15 tahun pengalaman di industri teknologi.',
            orderIndex: 0,
            isActive: true,
        },
        {
            name: 'Siti Aminah',
            role: 'Lead Developer',
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCI0yNhDQZRnJqm5xBTngagazoUfJLPYBnQLxIiDhCBSQeSjwbCSP5USMEhhY5T8XctQwGsd6DOvT9fq_gPfWIzqVEumHmZG_qg6a9bQVVer2y3e_Zzm8Vd0kxKaRwMllH1eLPOAXRxsLb3LsrNg_d1xqESbZntkfUjj5r3CoiZI9x3OdoSHDuS9zwSxR4Z7LafnILxUiyanmN66YPlHMjAZKOUHjQUEbxdeQ42JDq-71CdaxeS4cU8I2pO1tSS4-9E1CtEB_yvBo0',
            bio: 'Full-stack developer dengan keahlian di React dan Node.js.',
            orderIndex: 1,
            isActive: true,
        },
        {
            name: 'Andi Pratama',
            role: 'UI/UX Designer',
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGNAHI54KXDSN2wJzEF3nbC0IwIbbCnd7h62HaZpvCTgNvaNri28EGjKFuH5hiSogzXgs1XN-H7xeaK27MAbNbFUF3CzfM6EfcgQLiGDgapd4hWassSoLbAsMqRgKAzBOga9-isXbmNXRubwQDU-ZoFe1DPzqtwroIoeJY32K7PgABtlwpAqPq9db2rzV1YYGIMKawRcdWgPFFleShkbSKammFioZA6MDodSMiF45F2pCWL6LuZ2OZO59EWjPEC-15Azw6ItZGsaE',
            bio: 'Desainer dengan passion untuk user experience.',
            orderIndex: 2,
            isActive: true,
        },
        {
            name: 'Reza Kurniawan',
            role: 'Backend Engineer',
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD1KKfNLlDUUR3xpnbJ2LAyMkG_RpZ0voOPWIRHM10gPoTaQzbzHnbKpyokldaQq9xG6hFmlv0Jwq1KfAfJMFSroJEkUlwMuCamUujos3MNNqq1KWCXFiqsVFwo7kAbgKblTQEOBz2YXn1gK7r6Pyt1C9JaEkAN7jXuqpH_yXQOmuCKhp7Ioog2IEqzyIr9g6Imh7wy19e7tvWaUrd-iNfSq9UattQ1wqpDnaMhkLISmLaTR-jU1K5u-DfKnpDGJloMpUmiEndvoo',
            bio: 'Ahli dalam arsitektur backend dan database.',
            orderIndex: 3,
            isActive: true,
        },
    ]).onConflictDoNothing();

    // ==================== PROJECT CATEGORIES ====================
    console.log('Seeding project categories...');
    const [catEcommerce, catCorporate, catLanding, catCustom] = await db.insert(projectCategories).values([
        { name: 'E-Commerce', slug: 'e-commerce' },
        { name: 'Corporate', slug: 'corporate' },
        { name: 'Landing Page', slug: 'landing-page' },
        { name: 'Custom App', slug: 'custom-app' },
    ]).onConflictDoNothing().returning();

    // ==================== INDUSTRIES ====================
    console.log('Seeding industries...');
    const [indFnb, indFashion, indTech, indHealth] = await db.insert(industries).values([
        { name: 'F&B', slug: 'fnb' },
        { name: 'Fashion', slug: 'fashion' },
        { name: 'Teknologi', slug: 'teknologi' },
        { name: 'Kesehatan', slug: 'kesehatan' },
    ]).onConflictDoNothing().returning();

    // ==================== TECHNOLOGIES ====================
    console.log('Seeding technologies...');
    const techs = await db.insert(technologies).values([
        { name: 'React' },
        { name: 'Next.js' },
        { name: 'Vue.js' },
        { name: 'Tailwind' },
        { name: 'Shopify' },
        { name: 'Laravel' },
        { name: 'Firebase' },
        { name: 'TypeScript' },
        { name: 'PWA' },
        { name: 'Stripe' },
        { name: 'Liquid' },
    ]).onConflictDoNothing().returning();

    // Create a map for easy lookup
    const techMap: Record<string, string> = {};
    techs.forEach((t) => {
        techMap[t.name] = t.id;
    });

    // ==================== PROJECTS ====================
    console.log('Seeding projects...');
    const projectsData = await db.insert(projects).values([
        {
            title: 'Luxe Mode Shop',
            slug: 'luxe-mode-shop',
            categoryId: catEcommerce?.id,
            industryId: indFashion?.id,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGXw6HvBaU_wBa_LE0J7b-sQtA9MtEIGalGAIvoai4PFxAhKlmKNDyn4BsGFdogNgAYcAPzVNbaiWosgHJZNVDr4brD_jIqlL6VIyRAGnfrwD3B5BuyeM7fTafW29xDKUqo7StHxzjvBrJH2IoEjpGsHndy11SCEmxfhfNPHAYOVqGR77QEfv9sxyFQKpirQup0o27VYBPjN1-I4UVP-kB1c21GEPC65Sw8Bjtvkryi9Z3VxqhQAQcAtOedzSsGCzw71l-9bzfO1s',
            challenge: 'Klien membutuhkan platform e-commerce yang mampu menangani flash sale dengan traffic tinggi (>50k user serentak) sekaligus memberikan pengalaman Virtual Try-On yang seamless di mobile web.',
            solution: 'Kami mengimplementasikan arsitektur headless commerce untuk performa maksimal. Fitur Virtual Try-On dibangun menggunakan WebGL yang ringan.',
            completedDate: '2023-12-15',
            isFeatured: true,
            orderIndex: 0,
        },
        {
            title: 'Innovate Tech Global',
            slug: 'innovate-tech-global',
            categoryId: catCorporate?.id,
            industryId: indTech?.id,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDr_s-2U68RiSEujBoiJiGYmiF6phgfwzNhiO8bAswY2sGShyVqO4JtQYps3D5__q-LOq8q7OzzygIf4ElhP7ZUGRAOPHQhtpyvTv1k0AwpOODEaVthJ7mx4yqVCoFLd6uI1YxFMVpeaP3wA7B1k5NxPXnQwZqsJIi1lWP-G4LucoIUp2JVFp79ps5ZYI0dez3HMlQW3iVmCWJLjXSJNGXIYjRBF5BggvyUZsnPJG7wgAuteLVvlLlVu4TN6y3ytPFf9uysI_hrH7w',
            challenge: 'Perusahaan teknologi global membutuhkan website korporat yang mencerminkan identitas futuristik mereka.',
            solution: 'Dibangun dengan Next.js untuk SSR dan SEO maksimal. Multilingual support diimplementasikan secara native.',
            completedDate: '2024-01-20',
            isFeatured: false,
            orderIndex: 1,
        },
        {
            title: 'MediCare Portal',
            slug: 'medicare-portal',
            categoryId: catCustom?.id,
            industryId: indHealth?.id,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnQ_FVxt_fDIQvUqvb905UcvfgM0QtvVqnJHAZV4lzKbaclhyyrsGjafyxOjUcJ0shUjJXCw6XlX-BAGq53tAmynMrjzWrhIJwdNy3EKJ6jOP2Cf9uc-3tZGkAZS6LWi3S6gamuLpYGuKSGJApekMAIxHdx7mOnQJPHXzqLk1GnxggJj8XoDaoYNvDake0z2ICeT-BLw5WKgQEMZBdARTd1BvLW_8DQZHXk1qdLOWJR4mNp0qW1B-dKojCY4t3Lo4UX12mDjj-sW4',
            challenge: 'Rumah sakit membutuhkan portal pasien yang aman dan compliant dengan regulasi data kesehatan.',
            solution: 'Pengembangan mengutamakan keamanan data dengan enkripsi end-to-end. UI/UX dirancang dengan prinsip aksesibilitas.',
            completedDate: '2023-11-10',
            isFeatured: false,
            orderIndex: 2,
        },
        {
            title: 'Burger Bros Launch',
            slug: 'burger-bros-launch',
            categoryId: catLanding?.id,
            industryId: indFnb?.id,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6L0x-PndFJw7kLnqxv0QADocv_bsZemGuZZVzXDODsyhal60L8rgyAVdFH5jPFZfNYDQta2VJMFSmSdwszPxPEhsXzvBTg-di7UlWCAMD-BsutrpIDzn83P-BAGQEvAuyKx07fLV0bQ3ppYNl6x-ojXNDRWGfaTh3x1Yylzz1dulJaw9bfL7XJkojZhUfYnUA4OsuYxQ9u0Bc7PE5rarEE2G6n90eVtR4ZOLbOfGuySRZWgLuqEYuVPZ5bki9zJFl8pB8EyMW3NQ',
            challenge: 'Brand F&B baru membutuhkan landing page yang appetizing dan terintegrasi dengan sistem delivery.',
            solution: 'Desain visual-heavy dengan fotografi makanan berkualitas tinggi. Integrasi API custom untuk sinkronisasi menu.',
            completedDate: '2024-02-28',
            isFeatured: false,
            orderIndex: 3,
        },
    ]).onConflictDoNothing().returning();

    // Add technologies to projects
    if (projectsData[0] && techMap['Shopify'] && techMap['Liquid'] && techMap['React']) {
        await db.insert(projectTechnologies).values([
            { projectId: projectsData[0].id, technologyId: techMap['Shopify'] },
            { projectId: projectsData[0].id, technologyId: techMap['Liquid'] },
            { projectId: projectsData[0].id, technologyId: techMap['React'] },
        ]).onConflictDoNothing();
    }

    if (projectsData[1] && techMap['Next.js'] && techMap['Tailwind']) {
        await db.insert(projectTechnologies).values([
            { projectId: projectsData[1].id, technologyId: techMap['Next.js'] },
            { projectId: projectsData[1].id, technologyId: techMap['Tailwind'] },
        ]).onConflictDoNothing();
    }

    // ==================== AUTHORS ====================
    console.log('Seeding authors...');
    const authorsData = await db.insert(authors).values([
        {
            name: 'Sarah Jenkins',
            avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEZSl4WDVX4X8_jh5Pj1xI1HLNjZCmdH7y_o8SI4lfKI4v98mKbhOQn300DWQFA-NuHz5CKQhWh5NPcak8DWdTAIQYnPz4309gyHpu9GI02z0cuwrldW9fyQUuJUcXDmj8tPNB3kNk27UdRb0y74NKtGQOMnEjhVyxY0XZntIwzclrbhd3JRKKZ-lkOFHBL3nJ2TUFNjbr4HxO65mM3N6Q_w82jQPIbvaMhrFvX_IE_Y4AgiNINgsOHIb6JUwVbrYJx1xmTVyPk9Y',
            bio: 'Senior Tech Writer',
        },
        {
            name: 'Mike Chen',
            bio: 'Frontend Developer',
        },
    ]).onConflictDoNothing().returning();

    // ==================== BLOG CATEGORIES ====================
    console.log('Seeding blog categories...');
    const blogCats = await db.insert(blogCategories).values([
        { name: 'Development', slug: 'development' },
        { name: 'Design UI/UX', slug: 'design' },
        { name: 'Marketing', slug: 'marketing' },
        { name: 'DevOps', slug: 'devops' },
    ]).onConflictDoNothing().returning();

    // ==================== BLOG POSTS ====================
    console.log('Seeding blog posts...');
    await db.insert(blogPosts).values([
        {
            title: 'How to Choose the Right Tech Stack for Your Startup in 2024',
            slug: 'how-to-choose-tech-stack-2024',
            excerpt: 'A comprehensive guide to selecting the technologies that will scale with your business needs.',
            content: '<p>Choosing the right technology stack is one of the most critical decisions...</p>',
            categoryId: blogCats[0]?.id,
            authorId: authorsData[0]?.id,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQkmd3djJoQCPLMmlFXsTIP6MS1lRrBW9M0cjz6Kk1vDYO0lGGep97wiz1hfIlmhWcTtfFcLsDK5KRynzVL3iuBB0yREffUB7JbHA9WacKbLs7ycHjEjNno3ScUA39EeMW4Nr-0wPOzUOPTsVgGhlcGwW82Zy1QhSQUU2GInlPQ89PMjVFdLHpgDHijF_t-0_4kAmrep4LwLXe1Jt4QZhPvGL675KHpb0jYUWi8pooiapq4UavjGW718C0IiVezOWOnW_-GAobO3g',
            readTime: '8 min read',
            isFeatured: true,
            isPublished: true,
            publishedAt: new Date('2023-11-15'),
        },
        {
            title: 'React vs Vue: Which Framework?',
            slug: 'react-vs-vue-comparison',
            excerpt: 'An in-depth comparison of the two most popular JavaScript frameworks.',
            content: '<p>Comparison content here...</p>',
            categoryId: blogCats[0]?.id,
            authorId: authorsData[1]?.id,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNq58iPc6kQ4LtiAa0V0RIwjnqL1eG2CP5wLqmVsbssnz-I2Ipic1tlCjotGMxGyjnEKTJY_BaEJ5K0MWqNAit1PuNthPQlHMJ3HeSyrMqTysowz0o4Y8F21BtEN1J6fKMCLiB8dfLbZkBfl7pDSnEYt-SMUG0aI6dr6K-gO-qdjBPHNfKRgNXok_W9UuvK7oHZDLWfNRyiK5k_k87QceVF6NGf3jXcVFPunChlYD7mmwr8PW9e6HRpge4VhKaCRVdco3NHAg_WzI',
            readTime: '6 min read',
            isFeatured: false,
            isPublished: true,
            publishedAt: new Date('2023-10-24'),
        },
    ]).onConflictDoNothing();

    // ==================== SERVICE PACKAGES ====================
    console.log('Seeding service packages...');
    const packages = await db.insert(servicePackages).values([
        {
            name: 'Starter',
            slug: 'starter',
            description: 'Cocok untuk personal branding atau UMKM.',
            price: 1500000,
            priceLabel: '1.5jt',
            isPopular: false,
            orderIndex: 0,
        },
        {
            name: 'Business',
            slug: 'business',
            description: 'Ideal untuk perusahaan berkembang & profesional.',
            price: 3500000,
            priceLabel: '3.5jt',
            isPopular: true,
            orderIndex: 1,
        },
        {
            name: 'Enterprise',
            slug: 'enterprise',
            description: 'Untuk startup, e-commerce, atau sistem khusus.',
            price: null,
            priceLabel: 'Hubungi Kami',
            isPopular: false,
            orderIndex: 2,
        },
    ]).onConflictDoNothing().returning();

    // Add features to packages
    if (packages[0]) {
        await db.insert(packageFeatures).values([
            { packageId: packages[0].id, featureText: '5 Halaman Website', orderIndex: 0 },
            { packageId: packages[0].id, featureText: 'Desain Responsif', orderIndex: 1 },
            { packageId: packages[0].id, featureText: 'SEO Basic Setup', orderIndex: 2 },
            { packageId: packages[0].id, featureText: 'Integrasi WhatsApp', orderIndex: 3 },
            { packageId: packages[0].id, featureText: 'Revisi 2x', orderIndex: 4 },
        ]).onConflictDoNothing();
    }

    if (packages[1]) {
        await db.insert(packageFeatures).values([
            { packageId: packages[1].id, featureText: '10 - 15 Halaman Website', orderIndex: 0 },
            { packageId: packages[1].id, featureText: 'CMS Admin Panel (Edit Sendiri)', orderIndex: 1 },
            { packageId: packages[1].id, featureText: 'SEO Advanced & Analytics', orderIndex: 2 },
            { packageId: packages[1].id, featureText: 'Gratis Domain & Hosting 1 Thn', orderIndex: 3 },
            { packageId: packages[1].id, featureText: 'Email Bisnis Profesional', orderIndex: 4 },
            { packageId: packages[1].id, featureText: 'Revisi 5x', orderIndex: 5 },
        ]).onConflictDoNothing();
    }

    if (packages[2]) {
        await db.insert(packageFeatures).values([
            { packageId: packages[2].id, featureText: 'Halaman Unlimited', orderIndex: 0 },
            { packageId: packages[2].id, featureText: 'Fitur Custom / Integrasi API', orderIndex: 1 },
            { packageId: packages[2].id, featureText: 'High Performance Server (VPS)', orderIndex: 2 },
            { packageId: packages[2].id, featureText: 'Prioritas Support 24/7', orderIndex: 3 },
            { packageId: packages[2].id, featureText: 'Revisi Unlimited', orderIndex: 4 },
        ]).onConflictDoNothing();
    }

    // ==================== PROJECT TYPES (for Quote) ====================
    console.log('Seeding project types...');
    await db.insert(projectTypes).values([
        { key: 'corporate', name: 'Company Profile', basePrice: 5000000 },
        { key: 'ecommerce', name: 'E-Commerce', basePrice: 8000000 },
        { key: 'landing', name: 'Landing Page', basePrice: 3000000 },
        { key: 'custom', name: 'Custom Web App', basePrice: 10000000 },
    ]).onConflictDoNothing();

    // ==================== QUOTE FEATURES ====================
    console.log('Seeding quote features...');
    await db.insert(quoteFeatures).values([
        { key: 'seo', name: 'SEO Optimization', price: 1500000 },
        { key: 'cms', name: 'CMS Admin Panel', price: 1500000 },
        { key: 'multilang', name: 'Multi-Language', price: 2500000 },
        { key: 'payment', name: 'Payment Gateway', price: 2500000 },
        { key: 'chat', name: 'Live Chat Integration', price: 500000 },
        { key: 'analytics', name: 'Analytics Dashboard', price: 750000 },
    ]).onConflictDoNothing();

    // ==================== TESTIMONIALS ====================
    console.log('Seeding testimonials...');
    await db.insert(testimonials).values([
        {
            clientName: 'Sarah Jenkins',
            clientTitle: 'CEO, DiamondCorp',
            content: 'Website baru kami tidak hanya terlihat fantastis, tetapi juga meningkatkan penjualan kami sebesar 200% dalam 3 bulan pertama. Tim WebDev sangat responsif dan profesional.',
            rating: 5,
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEyaWNulXsMs3hGWVC_2pINPjh9jaq6DYpEP_p8MncPnO0mXXh4a5PHVWN606Re6pi1S2-RMIt8TxN3x7fRGmN9afb9onovwamTXLW32w9FgPxPXf29QHubfuTUZUFxjkt9oUPJEPkDH7YoDbRdWrda7b1GtO5J44kQXVkXKI7hY-Ce9jD0oNXUGvXG6Edo1NVnx2t7acel89-KHxIjbAGU4lu63qf9__hmLgh2qouSZoG5XfhVjBbWbqMMkHd-x6PcPoANXDooLg',
            type: 'video',
            isFeatured: true,
            orderIndex: 0,
        },
        {
            clientName: 'Ahmad Fauzi',
            clientTitle: 'Founder, TechStart ID',
            content: 'Tim yang sangat profesional dan hasil kerja yang luar biasa. Rekomendasi untuk siapa saja yang butuh website berkualitas.',
            rating: 5,
            type: 'text',
            isFeatured: false,
            orderIndex: 1,
        },
    ]).onConflictDoNothing();

    // ==================== COMPANY STATS ====================
    console.log('Seeding company stats...');
    await db.insert(companyStats).values([
        { key: 'clients', value: '200+', label: 'Klien Puas', orderIndex: 0 },
        { key: 'projects', value: '350+', label: 'Project Selesai', orderIndex: 1 },
        { key: 'years', value: '10+', label: 'Tahun Pengalaman', orderIndex: 2 },
        { key: 'rating', value: '4.9/5', label: 'Rating Rata-rata', orderIndex: 3 },
    ]).onConflictDoNothing();

    // ==================== SITE SETTINGS ====================
    console.log('Seeding site settings...');
    await db.insert(siteSettings).values([
        { key: 'company_name', value: 'WebDev Agency' },
        { key: 'email', value: 'hello@webdevagency.id' },
        { key: 'phone', value: '+62 21 1234 5678' },
        { key: 'whatsapp', value: '+6281234567890' },
        { key: 'address', value: 'Jl. Sudirman No. 123, Jakarta Selatan' },
    ]).onConflictDoNothing();

    console.log('✅ Seeding complete!');
}

seed()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    });
