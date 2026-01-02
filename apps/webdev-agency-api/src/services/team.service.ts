import { db } from '../config/database.js';
import { teamMembers, TeamMember, NewTeamMember } from '../db/schema/team.js';
import { eq, asc } from 'drizzle-orm';

export class TeamService {
    // Get all active team members
    async getAll(): Promise<TeamMember[]> {
        return await db
            .select()
            .from(teamMembers)
            .where(eq(teamMembers.isActive, true))
            .orderBy(asc(teamMembers.orderIndex));
    }

    // Get team member by ID
    async getById(id: string): Promise<TeamMember | undefined> {
        const result = await db
            .select()
            .from(teamMembers)
            .where(eq(teamMembers.id, id));
        return result[0];
    }

    // Create new team member (admin)
    async create(data: NewTeamMember): Promise<TeamMember> {
        const result = await db
            .insert(teamMembers)
            .values(data)
            .returning();
        return result[0];
    }

    // Update team member (admin)
    async update(id: string, data: Partial<NewTeamMember>): Promise<TeamMember | undefined> {
        const result = await db
            .update(teamMembers)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(teamMembers.id, id))
            .returning();
        return result[0];
    }

    // Delete team member (admin)
    async delete(id: string): Promise<boolean> {
        const result = await db
            .delete(teamMembers)
            .where(eq(teamMembers.id, id));
        return true;
    }
}

export const teamService = new TeamService();
