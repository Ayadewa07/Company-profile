import { pgTable, uuid, varchar, text, integer } from 'drizzle-orm/pg-core';

// Company Stats (shown on homepage and about page)
export const companyStats = pgTable('company_stats', {
    id: uuid('id').primaryKey().defaultRandom(),
    key: varchar('key', { length: 50 }).notNull().unique(), // clients, projects, years, rating
    value: varchar('value', { length: 20 }).notNull(), // "200+", "4.9/5"
    label: varchar('label', { length: 50 }).notNull(), // "Klien Puas", "Rating Rata-rata"
    orderIndex: integer('order_index').default(0),
});

// Site Settings (general configuration)
export const siteSettings = pgTable('site_settings', {
    id: uuid('id').primaryKey().defaultRandom(),
    key: varchar('key', { length: 50 }).notNull().unique(), // company_name, whatsapp, email, address
    value: text('value'),
});

export type CompanyStat = typeof companyStats.$inferSelect;
export type NewCompanyStat = typeof companyStats.$inferInsert;
export type SiteSetting = typeof siteSettings.$inferSelect;
