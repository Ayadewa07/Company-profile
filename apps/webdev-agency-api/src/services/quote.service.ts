import { db } from '../config/database.js';
import {
    quotes,
    projectTypes,
    quoteFeatures,
    quoteFeatureSelections,
    Quote,
    NewQuote,
    ProjectType,
    QuoteFeature,
} from '../db/schema/quotes.js';
import { eq, asc, desc } from 'drizzle-orm';

export interface QuoteWithRelations extends Quote {
    projectType: ProjectType | null;
    selectedFeatures: QuoteFeature[];
}

export interface CreateQuoteDTO {
    projectTypeKey: string;
    name: string;
    email: string;
    phone?: string;
    company?: string;
    budgetRange?: number;
    timeline?: string;
    message?: string;
    featureKeys: string[];
}

export class QuoteService {
    // Get all project types
    async getProjectTypes(): Promise<ProjectType[]> {
        return await db.select().from(projectTypes);
    }

    // Get all available features for quotes
    async getFeatures(): Promise<QuoteFeature[]> {
        return await db.select().from(quoteFeatures);
    }

    // Calculate quote price
    async calculatePrice(projectTypeKey: string, featureKeys: string[]): Promise<number> {
        // Get project type base price
        const projectType = await db
            .select()
            .from(projectTypes)
            .where(eq(projectTypes.key, projectTypeKey));

        if (!projectType[0]) return 0;

        let total = projectType[0].basePrice;

        // Add feature prices
        if (featureKeys.length > 0) {
            const features = await db.select().from(quoteFeatures);
            featureKeys.forEach((key) => {
                const feature = features.find((f) => f.key === key);
                if (feature) {
                    total += feature.price;
                }
            });
        }

        return total;
    }

    // Submit new quote
    async create(data: CreateQuoteDTO): Promise<Quote> {
        // Get project type
        const projectType = await db
            .select()
            .from(projectTypes)
            .where(eq(projectTypes.key, data.projectTypeKey));

        // Calculate total price
        const totalPrice = await this.calculatePrice(data.projectTypeKey, data.featureKeys);

        // Create quote
        const result = await db
            .insert(quotes)
            .values({
                projectTypeId: projectType[0]?.id,
                name: data.name,
                email: data.email,
                phone: data.phone,
                company: data.company,
                budgetRange: data.budgetRange,
                timeline: data.timeline,
                message: data.message,
                totalPrice,
                status: 'pending',
            })
            .returning();

        const quote = result[0];

        // Add feature selections
        if (data.featureKeys.length > 0) {
            const features = await db.select().from(quoteFeatures);
            const selections = data.featureKeys
                .map((key) => {
                    const feature = features.find((f) => f.key === key);
                    return feature ? { quoteId: quote.id, featureId: feature.id } : null;
                })
                .filter(Boolean);

            if (selections.length > 0) {
                await db.insert(quoteFeatureSelections).values(selections as any);
            }
        }

        return quote;
    }

    // Get all quotes (admin)
    async getAll(status?: string): Promise<QuoteWithRelations[]> {
        const quotesList = await db.query.quotes.findMany({
            with: {
                projectType: true,
                featureSelections: {
                    with: {
                        feature: true,
                    },
                },
            },
            orderBy: desc(quotes.createdAt),
        });

        let result = quotesList.map((q) => ({
            ...q,
            selectedFeatures: q.featureSelections.map((fs) => fs.feature),
        }));

        if (status) {
            result = result.filter((q) => q.status === status);
        }

        return result;
    }

    // Update quote status (admin)
    async updateStatus(id: string, status: string): Promise<Quote | undefined> {
        const result = await db
            .update(quotes)
            .set({ status, updatedAt: new Date() })
            .where(eq(quotes.id, id))
            .returning();
        return result[0];
    }
}

export const quoteService = new QuoteService();
