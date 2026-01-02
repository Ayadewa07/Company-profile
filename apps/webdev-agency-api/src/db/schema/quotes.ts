import { pgTable, uuid, varchar, text, integer, timestamp, primaryKey } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Project Types for quote form (corporate, ecommerce, landing, custom)
export const projectTypes = pgTable('project_types', {
    id: uuid('id').primaryKey().defaultRandom(),
    key: varchar('key', { length: 50 }).notNull().unique(),
    name: varchar('name', { length: 100 }).notNull(),
    basePrice: integer('base_price').notNull(),
});

// Quote Features (add-on features with prices)
export const quoteFeatures = pgTable('quote_features', {
    id: uuid('id').primaryKey().defaultRandom(),
    key: varchar('key', { length: 50 }).notNull().unique(), // seo, cms, multilang, payment, chat, analytics
    name: varchar('name', { length: 100 }).notNull(),
    price: integer('price').notNull(),
});

// Quotes (submitted by clients)
export const quotes = pgTable('quotes', {
    id: uuid('id').primaryKey().defaultRandom(),
    projectTypeId: uuid('project_type_id').references(() => projectTypes.id),
    name: varchar('name', { length: 100 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    phone: varchar('phone', { length: 20 }),
    company: varchar('company', { length: 200 }),
    budgetRange: integer('budget_range'), // 1-4 scale
    timeline: varchar('timeline', { length: 50 }), // "1-2 Bulan" etc.
    message: text('message'),
    totalPrice: integer('total_price'),
    status: varchar('status', { length: 20 }).default('pending'), // pending, reviewed, accepted, rejected
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

// Junction table for quote feature selections
export const quoteFeatureSelections = pgTable('quote_feature_selections', {
    quoteId: uuid('quote_id')
        .notNull()
        .references(() => quotes.id, { onDelete: 'cascade' }),
    featureId: uuid('feature_id')
        .notNull()
        .references(() => quoteFeatures.id, { onDelete: 'cascade' }),
}, (table) => ({
    pk: primaryKey({ columns: [table.quoteId, table.featureId] }),
}));

// Relations
export const quotesRelations = relations(quotes, ({ one, many }) => ({
    projectType: one(projectTypes, {
        fields: [quotes.projectTypeId],
        references: [projectTypes.id],
    }),
    featureSelections: many(quoteFeatureSelections),
}));

export const quoteFeatureSelectionsRelations = relations(quoteFeatureSelections, ({ one }) => ({
    quote: one(quotes, {
        fields: [quoteFeatureSelections.quoteId],
        references: [quotes.id],
    }),
    feature: one(quoteFeatures, {
        fields: [quoteFeatureSelections.featureId],
        references: [quoteFeatures.id],
    }),
}));

export type Quote = typeof quotes.$inferSelect;
export type NewQuote = typeof quotes.$inferInsert;
export type ProjectType = typeof projectTypes.$inferSelect;
export type QuoteFeature = typeof quoteFeatures.$inferSelect;
