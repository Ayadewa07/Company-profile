import { Router, Request, Response } from 'express';
import { projectService } from '../services/project.service.js';

const router = Router();

// GET /api/projects - Get all projects (with optional filters)
router.get('/', async (req: Request, res: Response) => {
    try {
        const { category, industry } = req.query;
        const projects = await projectService.getAll({
            category: category as string,
            industry: industry as string,
        });
        res.json({ success: true, data: projects });
    } catch (error) {
        console.error('Error fetching projects:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch projects' });
    }
});

// GET /api/projects/categories - Get all categories
router.get('/categories', async (req: Request, res: Response) => {
    try {
        const categories = await projectService.getCategories();
        res.json({ success: true, data: categories });
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch categories' });
    }
});

// GET /api/projects/industries - Get all industries
router.get('/industries', async (req: Request, res: Response) => {
    try {
        const industries = await projectService.getIndustries();
        res.json({ success: true, data: industries });
    } catch (error) {
        console.error('Error fetching industries:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch industries' });
    }
});

// GET /api/projects/:slug - Get project by slug
router.get('/:slug', async (req: Request, res: Response) => {
    try {
        const project = await projectService.getBySlug(req.params.slug);
        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }
        res.json({ success: true, data: project });
    } catch (error) {
        console.error('Error fetching project:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch project' });
    }
});

export default router;
