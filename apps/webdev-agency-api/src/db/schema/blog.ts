import { pgTable, uuid, varchar, text, boolean, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { user } from './auth.js';

// Authors (can be linked to admin users)
export const authors = pgTable('authors', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 100 }).notNull(),
    avatarUrl: text('avatar_url'),
    bio: text('bio'),
    userId: text('user_id').references(() => user.id),
});

// Blog Categories
export const blogCategories = pgTable('blog_categories', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 50 }).notNull(),
    slug: varchar('slug', { length: 50 }).notNull().unique(),
});

// Blog Posts
export const blogPosts = pgTable('blog_posts', {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 255 }).notNull(),
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    excerpt: text('excerpt'),
    content: text('content'),
    categoryId: uuid('category_id').references(() => blogCategories.id),
    authorId: uuid('author_id').references(() => authors.id),
    imageUrl: text('image_url'),
    detailImageUrl: text('detail_image_url'),
    readTime: varchar('read_time', { length: 20 }),
    isFeatured: boolean('is_featured').default(false),
    isPublished: boolean('is_published').default(false),
    publishedAt: timestamp('published_at'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

// Relations
export const blogPostsRelations = relations(blogPosts, ({ one }) => ({
    category: one(blogCategories, {
        fields: [blogPosts.categoryId],
        references: [blogCategories.id],
    }),
    author: one(authors, {
        fields: [blogPosts.authorId],
        references: [authors.id],
    }),
}));

export const authorsRelations = relations(authors, ({ many }) => ({
    posts: many(blogPosts),
}));

export type BlogPost = typeof blogPosts.$inferSelect;
export type NewBlogPost = typeof blogPosts.$inferInsert;
export type Author = typeof authors.$inferSelect;
export type BlogCategory = typeof blogCategories.$inferSelect;
