import React from 'react';
import { useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import BlogPostDetail from '../components/blog/BlogPostDetail';
import { blogPosts } from '../data/blogData';

const BlogPost = () => {
    const { id } = useParams();
    const post = blogPosts.find(p => p.id === parseInt(id));

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white transition-colors duration-200">
            <main className="layout-container flex h-full grow flex-col pt-24 pb-12 px-4 md:px-10 max-w-7xl mx-auto w-full">
                {post ? (
                    <BlogPostDetail post={post} />
                ) : (
                    <div className="text-center py-20">
                        <h1 className="text-2xl font-bold">Article not found</h1>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default BlogPost;
