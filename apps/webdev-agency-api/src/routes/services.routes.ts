import { Router, Request, Response } from 'express';
import { serviceService } from '../services/service.service.js';
import { quoteService } from '../services/quote.service.js';

const router = Router();

// GET /api/services/packages - Get all service packages
router.get('/packages', async (req: Request, res: Response) => {
    try {
        const packages = await serviceService.getPackages();
        res.json({ success: true, data: packages });
    } catch (error) {
        console.error('Error fetching packages:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch packages' });
    }
});

// GET /api/services/project-types - Get project types for quote form
router.get('/project-types', async (req: Request, res: Response) => {
    try {
        const types = await quoteService.getProjectTypes();
        res.json({ success: true, data: types });
    } catch (error) {
        console.error('Error fetching project types:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch project types' });
    }
});

// GET /api/services/features - Get add-on features for quote form
router.get('/features', async (req: Request, res: Response) => {
    try {
        const features = await quoteService.getFeatures();
        res.json({ success: true, data: features });
    } catch (error) {
        console.error('Error fetching features:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch features' });
    }
});

// GET /api/services/packages/:slug - Get package by slug
router.get('/packages/:slug', async (req: Request, res: Response) => {
    try {
        const pkg = await serviceService.getPackageBySlug(req.params.slug);
        if (!pkg) {
            return res.status(404).json({ success: false, error: 'Package not found' });
        }
        res.json({ success: true, data: pkg });
    } catch (error) {
        console.error('Error fetching package:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch package' });
    }
});

export default router;
