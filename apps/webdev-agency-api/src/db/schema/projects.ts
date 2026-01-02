import { pgTable, uuid, varchar, text, integer, boolean, timestamp, date, primaryKey } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Project Categories (E-commerce, Corporate, Landing Page, Custom App)
export const projectCategories = pgTable('project_categories', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 50 }).notNull(),
    slug: varchar('slug', { length: 50 }).notNull().unique(),
});

// Industries (F&B, Fashion, Teknologi, Kesehatan)
export const industries = pgTable('industries', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 50 }).notNull(),
    slug: varchar('slug', { length: 50 }).notNull().unique(),
});

// Technologies (React, Next.js, Vue.js, etc.)
export const technologies = pgTable('technologies', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 50 }).notNull(),
    iconUrl: text('icon_url'),
});

// Projects (Portfolio items)
export const projects = pgTable('projects', {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 200 }).notNull(),
    slug: varchar('slug', { length: 200 }).notNull().unique(),
    categoryId: uuid('category_id').references(() => projectCategories.id),
    industryId: uuid('industry_id').references(() => industries.id),
    imageUrl: text('image_url'),
    challenge: text('challenge'),
    solution: text('solution'),
    completedDate: date('completed_date'),
    isFeatured: boolean('is_featured').default(false),
    orderIndex: integer('order_index').default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

// Junction table for project technologies (many-to-many)
export const projectTechnologies = pgTable('project_technologies', {
    projectId: uuid('project_id')
        .notNull()
        .references(() => projects.id, { onDelete: 'cascade' }),
    technologyId: uuid('technology_id')
        .notNull()
        .references(() => technologies.id, { onDelete: 'cascade' }),
}, (table) => ({
    pk: primaryKey({ columns: [table.projectId, table.technologyId] }),
}));

// Relations
export const projectsRelations = relations(projects, ({ one, many }) => ({
    category: one(projectCategories, {
        fields: [projects.categoryId],
        references: [projectCategories.id],
    }),
    industry: one(industries, {
        fields: [projects.industryId],
        references: [industries.id],
    }),
    technologies: many(projectTechnologies),
}));

export const projectTechnologiesRelations = relations(projectTechnologies, ({ one }) => ({
    project: one(projects, {
        fields: [projectTechnologies.projectId],
        references: [projects.id],
    }),
    technology: one(technologies, {
        fields: [projectTechnologies.technologyId],
        references: [technologies.id],
    }),
}));

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
export type ProjectCategory = typeof projectCategories.$inferSelect;
export type Industry = typeof industries.$inferSelect;
export type Technology = typeof technologies.$inferSelect;
