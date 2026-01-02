import { pgTable, uuid, varchar, text, integer, boolean, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Service Packages (Starter, Business, Enterprise)
export const servicePackages = pgTable('service_packages', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 100 }).notNull(),
    slug: varchar('slug', { length: 100 }).notNull().unique(),
    description: text('description'),
    price: integer('price'), // null for "Contact" pricing
    priceLabel: varchar('price_label', { length: 50 }), // "1.5jt", "Hubungi Kami"
    isPopular: boolean('is_popular').default(false),
    orderIndex: integer('order_index').default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

// Package Features (list items for each package)
export const packageFeatures = pgTable('package_features', {
    id: uuid('id').primaryKey().defaultRandom(),
    packageId: uuid('package_id')
        .notNull()
        .references(() => servicePackages.id, { onDelete: 'cascade' }),
    featureText: varchar('feature_text', { length: 200 }).notNull(),
    orderIndex: integer('order_index').default(0),
});

// Relations
export const servicePackagesRelations = relations(servicePackages, ({ many }) => ({
    features: many(packageFeatures),
}));

export const packageFeaturesRelations = relations(packageFeatures, ({ one }) => ({
    package: one(servicePackages, {
        fields: [packageFeatures.packageId],
        references: [servicePackages.id],
    }),
}));

export type ServicePackage = typeof servicePackages.$inferSelect;
export type NewServicePackage = typeof servicePackages.$inferInsert;
export type PackageFeature = typeof packageFeatures.$inferSelect;
