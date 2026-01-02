import { db } from '../config/database.js';
import { companyStats, siteSettings, CompanyStat, SiteSetting } from '../db/schema/settings.js';
import { eq, asc } from 'drizzle-orm';

export class SettingsService {
    // Get all company stats
    async getStats(): Promise<CompanyStat[]> {
        return await db
            .select()
            .from(companyStats)
            .orderBy(asc(companyStats.orderIndex));
    }

    // Update stat (admin)
    async updateStat(key: string, value: string): Promise<CompanyStat | undefined> {
        const result = await db
            .update(companyStats)
            .set({ value })
            .where(eq(companyStats.key, key))
            .returning();
        return result[0];
    }

    // Get all site settings
    async getGeneralSettings(): Promise<Record<string, string>> {
        const settings = await db.select().from(siteSettings);
        return settings.reduce((acc, setting) => {
            acc[setting.key] = setting.value || '';
            return acc;
        }, {} as Record<string, string>);
    }

    // Get specific setting
    async getSetting(key: string): Promise<string | undefined> {
        const result = await db
            .select()
            .from(siteSettings)
            .where(eq(siteSettings.key, key));
        return result[0]?.value || undefined;
    }

    // Update setting (admin)
    async updateSetting(key: string, value: string): Promise<SiteSetting | undefined> {
        // Try to update existing
        const existing = await db
            .select()
            .from(siteSettings)
            .where(eq(siteSettings.key, key));

        if (existing[0]) {
            const result = await db
                .update(siteSettings)
                .set({ value })
                .where(eq(siteSettings.key, key))
                .returning();
            return result[0];
        } else {
            // Create new setting
            const result = await db
                .insert(siteSettings)
                .values({ key, value })
                .returning();
            return result[0];
        }
    }

    // Update multiple settings (admin)
    async updateSettings(settings: Record<string, string>): Promise<void> {
        for (const [key, value] of Object.entries(settings)) {
            await this.updateSetting(key, value);
        }
    }
}

export const settingsService = new SettingsService();
