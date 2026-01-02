import { db } from '../config/database.js';
import { testimonials, Testimonial, NewTestimonial } from '../db/schema/testimonials.js';
import { eq, asc, and } from 'drizzle-orm';

export class TestimonialService {
    // Get all testimonials
    async getAll(): Promise<Testimonial[]> {
        return await db
            .select()
            .from(testimonials)
            .orderBy(asc(testimonials.orderIndex));
    }

    // Get featured testimonial
    async getFeatured(): Promise<Testimonial | undefined> {
        const result = await db
            .select()
            .from(testimonials)
            .where(eq(testimonials.isFeatured, true))
            .limit(1);
        return result[0];
    }

    // Get testimonials by type
    async getByType(type: 'video' | 'text'): Promise<Testimonial[]> {
        return await db
            .select()
            .from(testimonials)
            .where(eq(testimonials.type, type))
            .orderBy(asc(testimonials.orderIndex));
    }

    // Create testimonial (admin)
    async create(data: NewTestimonial): Promise<Testimonial> {
        const result = await db.insert(testimonials).values(data).returning();
        return result[0];
    }

    // Update testimonial (admin)
    async update(id: string, data: Partial<NewTestimonial>): Promise<Testimonial | undefined> {
        const result = await db
            .update(testimonials)
            .set(data)
            .where(eq(testimonials.id, id))
            .returning();
        return result[0];
    }

    // Delete testimonial (admin)
    async delete(id: string): Promise<boolean> {
        await db.delete(testimonials).where(eq(testimonials.id, id));
        return true;
    }
}

export const testimonialService = new TestimonialService();
