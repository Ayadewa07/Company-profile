import { db } from '../config/database.js';
import {
    blogPosts,
    blogCategories,
    authors,
    BlogPost,
    NewBlogPost,
    BlogCategory,
    Author,
} from '../db/schema/blog.js';
import { eq, asc, desc, and } from 'drizzle-orm';

export interface BlogPostWithRelations extends BlogPost {
    category: BlogCategory | null;
    author: Author | null;
}

export interface BlogFilters {
    category?: string;
    limit?: number;
    page?: number;
}

export class BlogService {
    // Get all published posts with pagination
    async getAll(filters?: BlogFilters): Promise<BlogPostWithRelations[]> {
        const limit = filters?.limit || 10;
        const page = filters?.page || 1;
        const offset = (page - 1) * limit;

        let query = db.query.blogPosts.findMany({
            where: eq(blogPosts.isPublished, true),
            with: {
                category: true,
                author: true,
            },
            orderBy: desc(blogPosts.publishedAt),
            limit,
            offset,
        });

        const posts = await query;

        // Filter by category if provided
        if (filters?.category) {
            return posts.filter((p) => p.category?.slug === filters.category);
        }

        return posts;
    }

    // Get featured post
    async getFeatured(): Promise<BlogPostWithRelations | undefined> {
        const post = await db.query.blogPosts.findFirst({
            where: and(eq(blogPosts.isPublished, true), eq(blogPosts.isFeatured, true)),
            with: {
                category: true,
                author: true,
            },
        });
        return post;
    }

    // Get post by slug
    async getBySlug(slug: string): Promise<BlogPostWithRelations | undefined> {
        const post = await db.query.blogPosts.findFirst({
            where: eq(blogPosts.slug, slug),
            with: {
                category: true,
                author: true,
            },
        });
        return post;
    }

    // Get popular posts
    async getPopular(limit: number = 3): Promise<BlogPost[]> {
        return await db
            .select()
            .from(blogPosts)
            .where(eq(blogPosts.isPublished, true))
            .orderBy(desc(blogPosts.publishedAt))
            .limit(limit);
    }

    // Get all categories with post counts
    async getCategories(): Promise<BlogCategory[]> {
        return await db.select().from(blogCategories);
    }

    // Create post (admin)
    async create(data: NewBlogPost): Promise<BlogPost> {
        const result = await db.insert(blogPosts).values(data).returning();
        return result[0];
    }

    // Update post (admin)
    async update(id: string, data: Partial<NewBlogPost>): Promise<BlogPost | undefined> {
        const result = await db
            .update(blogPosts)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(blogPosts.id, id))
            .returning();
        return result[0];
    }

    // Delete post (admin)
    async delete(id: string): Promise<boolean> {
        await db.delete(blogPosts).where(eq(blogPosts.id, id));
        return true;
    }
}

export const blogService = new BlogService();
