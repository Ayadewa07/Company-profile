import { Router, Request, Response } from 'express';
import { settingsService } from '../services/settings.service.js';

const router = Router();

// GET /api/settings/stats - Get company stats
router.get('/stats', async (req: Request, res: Response) => {
    try {
        const stats = await settingsService.getStats();
        res.json({ success: true, data: stats });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch stats' });
    }
});

// GET /api/settings/general - Get general site settings
router.get('/general', async (req: Request, res: Response) => {
    try {
        const settings = await settingsService.getGeneralSettings();
        res.json({ success: true, data: settings });
    } catch (error) {
        console.error('Error fetching settings:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch settings' });
    }
});

export default router;
