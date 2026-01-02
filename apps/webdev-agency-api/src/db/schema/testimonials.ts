import { pgTable, uuid, varchar, text, integer, boolean, timestamp } from 'drizzle-orm/pg-core';

// Testimonials
export const testimonials = pgTable('testimonials', {
    id: uuid('id').primaryKey().defaultRandom(),
    clientName: varchar('client_name', { length: 100 }).notNull(),
    clientTitle: varchar('client_title', { length: 100 }), // "CEO, DiamondCorp"
    content: text('content').notNull(),
    rating: integer('rating').default(5), // 1-5 stars
    imageUrl: text('image_url'),
    videoUrl: text('video_url'),
    type: varchar('type', { length: 20 }).default('text'), // video, text
    isFeatured: boolean('is_featured').default(false),
    orderIndex: integer('order_index').default(0),
    createdAt: timestamp('created_at').defaultNow(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type NewTestimonial = typeof testimonials.$inferInsert;
