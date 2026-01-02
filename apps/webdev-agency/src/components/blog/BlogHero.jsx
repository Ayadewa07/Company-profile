import React from 'react';
import { Link } from 'react-router-dom';

const BlogHero = ({ post }) => {
    if (!post) return null;

    return (
        <section className="mb-16 reveal-element">
            <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#1a202c] shadow-xl border border-gray-100 dark:border-gray-800 flex flex-col lg:flex-row h-auto lg:h-[500px]">
                <div
                    className="w-full lg:w-3/5 h-64 lg:h-full bg-cover bg-center relative group overflow-hidden"
                    style={{ backgroundImage: `url("${post.image}")` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:bg-black/20 lg:group-hover:bg-black/10 transition-all duration-500"></div>
                </div>
                <div className="w-full lg:w-2/5 p-8 md:p-12 flex flex-col justify-center items-start gap-6">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full">Featured Article</span>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-[#111418] dark:text-white">
                        {post.title}
                    </h1>
                    <p className="text-[#617589] dark:text-gray-400 text-base leading-relaxed line-clamp-3">
                        {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                        <Link to={`/blog/${post.id}`} className="h-12 px-6 bg-primary text-white text-sm font-bold rounded-lg hover:bg-blue-600 transition-all flex items-center gap-2 shadow-lg shadow-primary/25">
                            Read Article <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">{post.readTime}</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogHero;
