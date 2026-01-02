import { db } from '../config/database.js';
import {
    servicePackages,
    packageFeatures,
    ServicePackage,
    PackageFeature,
} from '../db/schema/services.js';
import { eq, asc } from 'drizzle-orm';

export interface ServicePackageWithFeatures extends ServicePackage {
    features: PackageFeature[];
}

export class ServiceService {
    // Get all service packages with features
    async getPackages(): Promise<ServicePackageWithFeatures[]> {
        const packages = await db.query.servicePackages.findMany({
            with: {
                features: {
                    orderBy: asc(packageFeatures.orderIndex),
                },
            },
            orderBy: asc(servicePackages.orderIndex),
        });
        return packages;
    }

    // Get package by slug
    async getPackageBySlug(slug: string): Promise<ServicePackageWithFeatures | undefined> {
        const pkg = await db.query.servicePackages.findFirst({
            where: eq(servicePackages.slug, slug),
            with: {
                features: {
                    orderBy: asc(packageFeatures.orderIndex),
                },
            },
        });
        return pkg;
    }

    // Create package (admin)
    async createPackage(data: Omit<ServicePackage, 'id' | 'createdAt' | 'updatedAt'>): Promise<ServicePackage> {
        const result = await db.insert(servicePackages).values(data as any).returning();
        return result[0];
    }

    // Update package (admin)
    async updatePackage(id: string, data: Partial<ServicePackage>): Promise<ServicePackage | undefined> {
        const result = await db
            .update(servicePackages)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(servicePackages.id, id))
            .returning();
        return result[0];
    }

    // Delete package (admin)
    async deletePackage(id: string): Promise<boolean> {
        await db.delete(servicePackages).where(eq(servicePackages.id, id));
        return true;
    }

    // Add feature to package (admin)
    async addFeature(packageId: string, featureText: string, orderIndex?: number): Promise<PackageFeature> {
        const result = await db
            .insert(packageFeatures)
            .values({ packageId, featureText, orderIndex })
            .returning();
        return result[0];
    }

    // Remove feature (admin)
    async removeFeature(featureId: string): Promise<boolean> {
        await db.delete(packageFeatures).where(eq(packageFeatures.id, featureId));
        return true;
    }
}

export const serviceService = new ServiceService();
