import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ post }) => {
    return (
        <article className="reveal-element flex flex-col group bg-white dark:bg-[#1a202c] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:-translate-y-1">
            <div className="h-48 w-full bg-cover bg-center overflow-hidden">
                <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url("${post.image}")` }}
                ></div>
            </div>
            <div className="p-5 flex flex-col flex-1 gap-3">
                <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                    <span className="text-primary bg-primary/5 px-2 py-0.5 rounded">{post.category}</span>
                    <span>{post.date}</span>
                </div>
                <h3 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors text-[#111418] dark:text-white">{post.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="mt-auto pt-4 text-sm font-bold text-primary flex items-center gap-1">
                    Read More <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
                </Link>
            </div>
        </article>
    );
};

export default BlogCard;
