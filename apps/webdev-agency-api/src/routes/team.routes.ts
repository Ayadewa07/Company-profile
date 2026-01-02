import { Router, Request, Response } from 'express';
import { teamService } from '../services/team.service.js';

const router = Router();

// GET /api/team - Get all team members
router.get('/', async (req: Request, res: Response) => {
    try {
        const members = await teamService.getAll();
        res.json({ success: true, data: members });
    } catch (error) {
        console.error('Error fetching team:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch team members' });
    }
});

// GET /api/team/:id - Get team member by ID
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const member = await teamService.getById(req.params.id);
        if (!member) {
            return res.status(404).json({ success: false, error: 'Team member not found' });
        }
        res.json({ success: true, data: member });
    } catch (error) {
        console.error('Error fetching team member:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch team member' });
    }
});

export default router;
