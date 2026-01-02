import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BlogHero from '../components/blog/BlogHero';
import BlogGrid from '../components/blog/BlogGrid';
import BlogSidebar from '../components/blog/BlogSidebar';
import { blogPosts } from '../data/blogData';

const Blog = () => {
    const featuredPost = blogPosts.find(post => post.featured);
    const gridPosts = blogPosts.filter(post => !post.featured);

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white transition-colors duration-200">
            <main className="layout-container flex h-full grow flex-col pt-24 pb-12 px-4 md:px-10 max-w-7xl mx-auto w-full">
                <BlogHero post={featuredPost} />
                <div className="flex flex-col lg:flex-row gap-8 xl:gap-12">
                    <BlogGrid posts={gridPosts} />
                    <BlogSidebar />
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Blog;
