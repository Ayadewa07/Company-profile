
export const blogPosts = [
    {
        id: 1,
        title: "How to Choose the Right Tech Stack for Your Startup in 2024",
        excerpt: "A comprehensive guide to selecting the technologies that will scale with your business needs, avoiding technical debt, and optimizing for performance.",
        content: `
            <p class="mb-6 first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px] first-letter:text-primary">
                Choosing the right technology stack is one of the most critical decisions a startup founder or CTO has to make. The technologies you select today will determine how fast you can develop, how easily you can hire, and how well your product will scale in the future.
            </p>
            <p class="mb-8">
                In this guide, we'll walk through the essential components of a modern tech stack, compare popular options like MERN vs. LAMP, and provide a framework for making the decision that aligns with your business goals.
            </p>
            <h2 class="text-2xl font-display font-bold text-[#111418] dark:text-white mt-12 mb-4" id="understanding-the-basics">1. Understanding the Basics</h2>
            <p class="mb-6">
                A tech stack is the combination of programming languages, frameworks, and tools used to build a web or mobile application. It generally consists of two sides:
            </p>
            <ul class="list-disc pl-6 mb-8 space-y-2 marker:text-primary">
                <li><strong>Client-side (Frontend):</strong> Everything the user interacts with.</li>
                <li><strong>Server-side (Backend):</strong> The logic, database, and server configuration.</li>
            </ul>
            <h2 class="text-2xl font-display font-bold text-[#111418] dark:text-white mt-12 mb-4" id="frontend-technologies">2. Frontend Technologies</h2>
            <p class="mb-6">
                For the frontend, the "Big Three" frameworks continue to dominate. Here is a quick comparison code snippet of a simple component structure in React.
            </p>
            <div class="bg-[#1e1e1e] text-gray-300 p-6 rounded-xl font-mono text-sm overflow-x-auto code-block mb-8 border border-gray-700">
<pre><code>import React, { useState } from 'react';
export default function TechSelector() {
  const [selected, setSelected] = useState('React');
  return (
    &lt;div className="p-4"&gt;
      &lt;h3&gt;Current Selection: {selected}&lt;/h3&gt;
      &lt;button onClick={() =&gt; setSelected('Vue')}&gt;
        Switch to Vue
      &lt;/button&gt;
    &lt;/div&gt;
  );
}</code></pre>
            </div>
            <p class="mb-6">
                React offers the largest ecosystem, while Vue is praised for its gentle learning curve. Angular remains a strong choice for enterprise-scale applications due to its strict structure.
            </p>
            <div class="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-primary p-6 my-8 rounded-r-lg">
                <h4 class="font-bold text-primary mb-2 flex items-center gap-2">
                    <span class="material-symbols-outlined">lightbulb</span>
                    Pro Tip
                </h4>
                <p class="text-base m-0 text-blue-900 dark:text-blue-100">
                    Don't choose a technology just because it's trendy. Choose one where you can easily find experienced developers within your budget.
                </p>
            </div>
            <h2 class="text-2xl font-display font-bold text-[#111418] dark:text-white mt-12 mb-4" id="backend-options">3. Backend Options</h2>
            <p class="mb-6">
                When it comes to the backend, you have to decide between SQL and NoSQL databases, and choose a server language like Node.js, Python, or Go. Node.js is excellent for I/O heavy operations and allows you to use JavaScript across the full stack.
            </p>
            <h2 class="text-2xl font-display font-bold text-[#111418] dark:text-white mt-12 mb-4" id="scalability-factors">4. Scalability Factors</h2>
            <p class="mb-6">
                Consider how your application will handle growth. Vertical scaling (adding more power to a single server) has limits. Horizontal scaling (adding more servers) is generally preferred for modern web apps.
            </p>
        `,
        category: "Development",
        date: "Nov 15, 2023",
        readTime: "8 min read",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQkmd3djJoQCPLMmlFXsTIP6MS1lRrBW9M0cjz6Kk1vDYO0lGGep97wiz1hfIlmhWcTtfFcLsDK5KRynzVL3iuBB0yREffUB7JbHA9WacKbLs7ycHjEjNno3ScUA39EeMW4Nr-0wPOzUOPTsVgGhlcGwW82Zy1QhSQUU2GInlPQ89PMjVFdLHpgDHijF_t-0_4kAmrep4LwLXe1Jt4QZhPvGL675KHpb0jYUWi8pooiapq4UavjGW718C0IiVezOWOnW_-GAobO3g",
        detailImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXn7n381TFexRnk3We6XsAICk-CPO1MHjq1zwqL0VWoPQw6vkemRWdMLpAxyWKhVtAlqJre_laUGmr-SCn2iwXeckAwtvPRE5k5pcRXZeVZkCTPS4yFfEOxPbBjGrAHf1613wEeEm85RyiXYb7lnliYNuiAOwndMh0GEHu79PwuX-vGOf-rO-WjNhmf5aj2lb_gRmaYTdn3_inNZ6mYDTbWVNR_QFKGxNTb_KftV8V7hgI2tWsAnuE_ZeKJuvl4ipknGHFwgGheYU",
        author: {
            name: "Sarah Jenkins",
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEZSl4WDVX4X8_jh5Pj1xI1HLNjZCmdH7y_o8SI4lfKI4v98mKbhOQn300DWQFA-NuHz5CKQhWh5NPcak8DWdTAIQYnPz4309gyHpu9GI02z0cuwrldW9fyQUuJUcXDmj8tPNB3kNk27UdRb0y74NKtGQOMnEjhVyxY0XZntIwzclrbhd3JRKKZ-lkOFHBL3nJ2TUFNjbr4HxO65mM3N6Q_w82jQPIbvaMhrFvX_IE_Y4AgiNINgsOHIb6JUwVbrYJx1xmTVyPk9Y"
        },
        featured: true
    },
    {
        id: 2,
        title: "React vs Vue: Which Framework?",
        excerpt: "An in-depth comparison of the two most popular JavaScript frameworks.",
        content: "<p>Comparison content here...</p>",
        category: "Development",
        date: "Oct 24, 2023",
        readTime: "6 min read",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNq58iPc6kQ4LtiAa0V0RIwjnqL1eG2CP5wLqmVsbssnz-I2Ipic1tlCjotGMxGyjnEKTJY_BaEJ5K0MWqNAit1PuNthPQlHMJ3HeSyrMqTysowz0o4Y8F21BtEN1J6fKMCLiB8dfLbZkBfl7pDSnEYt-SMUG0aI6dr6K-gO-qdjBPHNfKRgNXok_W9UuvK7oHZDLWfNRyiK5k_k87QceVF6NGf3jXcVFPunChlYD7mmwr8PW9e6HRpge4VhKaCRVdco3NHAg_WzI",
        author: { name: "Mike Chen", avatar: "" },
        featured: false
    },
    {
        id: 3,
        title: "SEO Best Practices for SPAs",
        excerpt: "How to ensure your React or Vue application ranks high on Google.",
        content: "<p>SEO content here...</p>",
        category: "Marketing",
        date: "Oct 20, 2023",
        readTime: "5 min read",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaGDUlUeFrRs0Z8Yf9CIICLlVANzm4NWIM229HeXc7QCodklyXUJw-DS1MXOgvKNnBL1C4NhCebn06ZHVFcijiBYgXZJD7JqWF6WTtX24wps6Z2EXrdAvGBjgGQjewzRSNin9Z1-jK1jCjBD23j8BP3Vhv430yG0IMjAQ8ZqYmAbZ_JrFqPd19mqXZM2ZIykENb776j_7tW4KzSiP8ABPVcp28aLkjqZO9wO92RGmcOXq-rfpBxpEk8Se_hmiMel8w5jI0bELMGe4",
        author: { name: "Sarah Jenkins", avatar: "" },
        featured: false
    },
    {
        id: 4,
        title: "Going Serverless: Pros and Cons",
        excerpt: "Is serverless architecture right for your next enterprise project?",
        content: "<p>Serverless content here...</p>",
        category: "DevOps",
        date: "Oct 18, 2023",
        readTime: "7 min read",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCE5hUC3tB2zPON5YeEQuofQVuGeythIL4O4y-n4etxCaCVHjg6QstZfF7p15ZsBhwnzcs-xJJP3lMAx5PXAoTGJ0cBzZQ5-CE_Zs74IcMsb_72seUolUxRwCdbbWoAg9AvXYuYRFtEVOKx3JUOXlNUr8oHghCBnHlhIpZJ1WlAuiybAQ237hWiNYwqv_UkXsjRCNe5W92sps3k0nLXzAgvPQ7Qam9DwMXdR3DG14MHb_3Ist-93f5UuEWJB0PXs0gG08u7--PIxFo",
        author: { name: "Alex Turner", avatar: "" },
        featured: false
    },
    {
        id: 5,
        title: "Importance of Micro-Interactions",
        excerpt: "Enhancing user experience through subtle animations.",
        content: "<p>Design content here...</p>",
        category: "Design",
        date: "Oct 15, 2023",
        readTime: "4 min read",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8ex95PysSz78xo-39rM8OjJJX7T-5L1aVlWsN2WVjvwCQKmqnSE1SrKjIv_z9XN-F666jWKspiAfU8mHzTIjYDd3IPVnD8cQuhH3dwHk72kCx5GARjJRQwhiDDCMOKWrhYQjUHI5d0CtyqvhigXBVWVDPwZY6gokwRrT8BADk60gtkEXJwyS4jvId4E6lMxdHf9I24GT95U3U_-Qd-HO9RH03C_UB0-w88_LzOnRX8JmJ3lpYoDtpsf8AlwFBSNIOIykQYrZW_p8",
        author: { name: "Jessica Lee", avatar: "" },
        featured: false
    },
    {
        id: 6,
        title: "Optimizing Core Web Vitals",
        excerpt: "Practical tips to improve your LCP and CLS scores.",
        content: "<p>Performance content here...</p>",
        category: "Engineering",
        date: "Oct 10, 2023",
        readTime: "6 min read",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDB44Us5AhPmdvH0zIxQruwKoVXP22wk_gUbJ9iQ_WOzc5Iw_RzfaOqZueU1dtcOmjoKSnuoOIxGvPOJASV5tIWGemaoRRjwxm28XaHwoFjDY1Jki1GhV7BeIcTH7jkuvi5_Hn9A3M1EUei3ycyNUxgxOdwlJViyM8wfVsUot8WaUvEU-9NFF4qvw2QF5AwGUkhIaf4_6GknGyOrn-QA8AuamlgZSzehGviLKxnErEoQSuuPSJwBUPtauVm8v7L6uD3qqkJCBEC1TY",
        author: { name: "David Kim", avatar: "" },
        featured: false
    },
    {
        id: 7,
        title: "WCAG 2.1 Developer Checklist",
        excerpt: "Ensuring your website is usable by everyone.",
        content: "<p>Accessibility content here...</p>",
        category: "Accessibility",
        date: "Oct 05, 2023",
        readTime: "5 min read",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCADLBZAS6AEE2ZOCPVLztimXfrlshXRcUMHwM6YryJbVjkjnVPFuCn9b8L8nSRPgLEInGeKr1DD5FErYr_Cc1Qly49FT5bfJTFjLnFAox-BsMklCUiCoxpw9xdee7ilO74wqZ1_AfWrLY1WrmgA8UF2yRAHylGDH4BEFxuQXBHojIorn-R9K9pk6mEHrIWTkm1cAt8hPZc3s8aX5h8spAXLe9j-438b2Lto4vwOxoJZ7ipcAHhZe-RG4524SmXah8O6Z608bgcI-o",
        author: { name: "Sarah Jenkins", avatar: "" },
        featured: false
    }
];

export const categories = [
    { name: "Development", count: 12 },
    { name: "Design UI/UX", count: 8 },
    { name: "Marketing", count: 5 },
    { name: "Case Studies", count: 4 },
];

export const popularPosts = [
    {
        id: 101,
        title: "10 Tips for scalable CSS Architecture",
        date: "Oct 22, 2023",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDU2ziJXyy9lGBdxeKmHJ4yeXU-W2xzDMHWJXBLWzwp6WiPUwUmT6mGhDOmSl4Y8_QC0bD5_7xEYmpJ_Bz9O72ByppGlyUlaMcvSA0k9YOVagtOUbVUU6X6j3YhCMBKf_u8hCY_0D_91R8KTLzmM99ghies1G21GtlOrrwjAGt4AH_HtOZviYAoiIHcIh9Or7lNhOFIl4sFrT6ovPSO8FV6Mcz3HZ-MDcdcuQmQXL838g7qVKSMuXPW0XgXf-NC6qJpB5aiVDzSWos"
    },
    {
        id: 102,
        title: "Mobile-First Design Strategy",
        date: "Sep 15, 2023",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDZIxoCiUhzlS0PrlAuSkMGHHTYqkGnJmM9XWBJX1wihhbqxfjqrqVPDlMNVw_5P4wKRx4t6VI8O2ujBQzrMnliLvD-VGR3urzDTMSFkNlJLneB4c9Hee-MMysl45n4JxgXfusKhxeatZTQFnoSqM7DduXf7UtzHuj_zHx0pudiTmNuK0iPAkruANuQ2H_1p5-h-lKryCs1E38gnTG-1UZQMlDZ_adT33CfVHkGv41LMhV01deFFkdpuZGBguitL5ivd15DqOgK7M"
    },
    {
        id: 103,
        title: "Why Python is dominating Backend",
        date: "Aug 02, 2023",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFn1cgT16xYy9vVDI3zmHOdZkLqXg4BPtf2tpUQJ9gvtWPga5ndIKzOmYFjc4aaJgah6TlAmCE_xzrbAt078iVib56K6jA6LntJVgbaJzKHTXoZR85GP5GrX4G6-uhbrw8ZLH0sb4GgKSkZENZxFDawSN6cxrjk-RG6rUKXegB0XllgM1uRf-vQwDH0yZvSoo1iJHqELS409DveuE0z945yZsvCvYSP1KmU4TrR8QN7MvXFPJJeormFm8l9FAG9tu-ud7Y3HzUdwg"
    }
];
