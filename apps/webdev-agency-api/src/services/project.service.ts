import { db } from '../config/database.js';
import {
    projects,
    projectCategories,
    industries,
    technologies,
    projectTechnologies,
    Project,
    NewProject,
    ProjectCategory,
    Industry,
    Technology,
} from '../db/schema/projects.js';
import { eq, asc, and } from 'drizzle-orm';

export interface ProjectFilters {
    category?: string;
    industry?: string;
}

export interface ProjectWithRelations extends Project {
    category: ProjectCategory | null;
    industry: Industry | null;
    technologies: Technology[];
}

export class ProjectService {
    // Get all projects with optional filters
    async getAll(filters?: ProjectFilters): Promise<ProjectWithRelations[]> {
        const projectList = await db.query.projects.findMany({
            with: {
                category: true,
                industry: true,
                technologies: {
                    with: {
                        technology: true,
                    },
                },
            },
            orderBy: asc(projects.orderIndex),
        });

        let result = projectList.map((p) => ({
            ...p,
            technologies: p.technologies.map((pt) => pt.technology),
        }));

        // Apply filters
        if (filters?.category && filters.category !== 'Semua') {
            result = result.filter((p) => p.category?.name === filters.category);
        }
        if (filters?.industry) {
            result = result.filter((p) => p.industry?.name === filters.industry);
        }

        return result;
    }

    // Get project by slug
    async getBySlug(slug: string): Promise<ProjectWithRelations | undefined> {
        const project = await db.query.projects.findFirst({
            where: eq(projects.slug, slug),
            with: {
                category: true,
                industry: true,
                technologies: {
                    with: {
                        technology: true,
                    },
                },
            },
        });

        if (!project) return undefined;

        return {
            ...project,
            technologies: project.technologies.map((pt) => pt.technology),
        };
    }

    // Get all categories
    async getCategories(): Promise<ProjectCategory[]> {
        return await db.select().from(projectCategories);
    }

    // Get all industries
    async getIndustries(): Promise<Industry[]> {
        return await db.select().from(industries);
    }

    // Create new project (admin)
    async create(data: NewProject, technologyIds?: string[]): Promise<Project> {
        const result = await db.insert(projects).values(data).returning();
        const project = result[0];

        // Add technologies if provided
        if (technologyIds && technologyIds.length > 0) {
            await db.insert(projectTechnologies).values(
                technologyIds.map((techId) => ({
                    projectId: project.id,
                    technologyId: techId,
                }))
            );
        }

        return project;
    }

    // Update project (admin)
    async update(id: string, data: Partial<NewProject>, technologyIds?: string[]): Promise<Project | undefined> {
        const result = await db
            .update(projects)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(projects.id, id))
            .returning();

        if (result[0] && technologyIds) {
            // Remove old technologies
            await db.delete(projectTechnologies).where(eq(projectTechnologies.projectId, id));
            // Add new technologies
            if (technologyIds.length > 0) {
                await db.insert(projectTechnologies).values(
                    technologyIds.map((techId) => ({
                        projectId: id,
                        technologyId: techId,
                    }))
                );
            }
        }

        return result[0];
    }

    // Delete project (admin)
    async delete(id: string): Promise<boolean> {
        await db.delete(projects).where(eq(projects.id, id));
        return true;
    }
}

export const projectService = new ProjectService();
