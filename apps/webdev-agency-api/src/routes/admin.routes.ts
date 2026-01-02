import { Router, Request, Response } from 'express';
import { teamService } from '../services/team.service.js';
import { projectService } from '../services/project.service.js';
import { blogService } from '../services/blog.service.js';
import { serviceService } from '../services/service.service.js';
import { quoteService } from '../services/quote.service.js';
import { testimonialService } from '../services/testimonial.service.js';
import { settingsService } from '../services/settings.service.js';

const router = Router();

// ================= TEAM ADMIN =================

// POST /api/admin/team - Create team member
router.post('/team', async (req: Request, res: Response) => {
    try {
        const member = await teamService.create(req.body);
        res.status(201).json({ success: true, data: member });
    } catch (error) {
        console.error('Error creating team member:', error);
        res.status(500).json({ success: false, error: 'Failed to create team member' });
    }
});

// PUT /api/admin/team/:id - Update team member
router.put('/team/:id', async (req: Request, res: Response) => {
    try {
        const member = await teamService.update(req.params.id, req.body);
        if (!member) {
            return res.status(404).json({ success: false, error: 'Team member not found' });
        }
        res.json({ success: true, data: member });
    } catch (error) {
        console.error('Error updating team member:', error);
        res.status(500).json({ success: false, error: 'Failed to update team member' });
    }
});

// DELETE /api/admin/team/:id - Delete team member
router.delete('/team/:id', async (req: Request, res: Response) => {
    try {
        await teamService.delete(req.params.id);
        res.json({ success: true, message: 'Team member deleted' });
    } catch (error) {
        console.error('Error deleting team member:', error);
        res.status(500).json({ success: false, error: 'Failed to delete team member' });
    }
});

// ================= PROJECTS ADMIN =================

// POST /api/admin/projects - Create project
router.post('/projects', async (req: Request, res: Response) => {
    try {
        const { technologyIds, ...data } = req.body;
        const project = await projectService.create(data, technologyIds);
        res.status(201).json({ success: true, data: project });
    } catch (error) {
        console.error('Error creating project:', error);
        res.status(500).json({ success: false, error: 'Failed to create project' });
    }
});

// PUT /api/admin/projects/:id - Update project
router.put('/projects/:id', async (req: Request, res: Response) => {
    try {
        const { technologyIds, ...data } = req.body;
        const project = await projectService.update(req.params.id, data, technologyIds);
        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }
        res.json({ success: true, data: project });
    } catch (error) {
        console.error('Error updating project:', error);
        res.status(500).json({ success: false, error: 'Failed to update project' });
    }
});

// DELETE /api/admin/projects/:id - Delete project
router.delete('/projects/:id', async (req: Request, res: Response) => {
    try {
        await projectService.delete(req.params.id);
        res.json({ success: true, message: 'Project deleted' });
    } catch (error) {
        console.error('Error deleting project:', error);
        res.status(500).json({ success: false, error: 'Failed to delete project' });
    }
});

// ================= BLOG ADMIN =================

// POST /api/admin/blog - Create blog post
router.post('/blog', async (req: Request, res: Response) => {
    try {
        const post = await blogService.create(req.body);
        res.status(201).json({ success: true, data: post });
    } catch (error) {
        console.error('Error creating post:', error);
        res.status(500).json({ success: false, error: 'Failed to create post' });
    }
});

// PUT /api/admin/blog/:id - Update blog post
router.put('/blog/:id', async (req: Request, res: Response) => {
    try {
        const post = await blogService.update(req.params.id, req.body);
        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }
        res.json({ success: true, data: post });
    } catch (error) {
        console.error('Error updating post:', error);
        res.status(500).json({ success: false, error: 'Failed to update post' });
    }
});

// DELETE /api/admin/blog/:id - Delete blog post
router.delete('/blog/:id', async (req: Request, res: Response) => {
    try {
        await blogService.delete(req.params.id);
        res.json({ success: true, message: 'Post deleted' });
    } catch (error) {
        console.error('Error deleting post:', error);
        res.status(500).json({ success: false, error: 'Failed to delete post' });
    }
});

// ================= QUOTES ADMIN =================

// GET /api/admin/quotes - Get all quotes
router.get('/quotes', async (req: Request, res: Response) => {
    try {
        const status = req.query.status as string | undefined;
        const quotes = await quoteService.getAll(status);
        res.json({ success: true, data: quotes });
    } catch (error) {
        console.error('Error fetching quotes:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch quotes' });
    }
});

// PUT /api/admin/quotes/:id/status - Update quote status
router.put('/quotes/:id/status', async (req: Request, res: Response) => {
    try {
        const { status } = req.body;
        if (!status) {
            return res.status(400).json({ success: false, error: 'Status is required' });
        }
        const quote = await quoteService.updateStatus(req.params.id, status);
        if (!quote) {
            return res.status(404).json({ success: false, error: 'Quote not found' });
        }
        res.json({ success: true, data: quote });
    } catch (error) {
        console.error('Error updating quote status:', error);
        res.status(500).json({ success: false, error: 'Failed to update quote status' });
    }
});

// ================= TESTIMONIALS ADMIN =================

// POST /api/admin/testimonials - Create testimonial
router.post('/testimonials', async (req: Request, res: Response) => {
    try {
        const testimonial = await testimonialService.create(req.body);
        res.status(201).json({ success: true, data: testimonial });
    } catch (error) {
        console.error('Error creating testimonial:', error);
        res.status(500).json({ success: false, error: 'Failed to create testimonial' });
    }
});

// PUT /api/admin/testimonials/:id - Update testimonial
router.put('/testimonials/:id', async (req: Request, res: Response) => {
    try {
        const testimonial = await testimonialService.update(req.params.id, req.body);
        if (!testimonial) {
            return res.status(404).json({ success: false, error: 'Testimonial not found' });
        }
        res.json({ success: true, data: testimonial });
    } catch (error) {
        console.error('Error updating testimonial:', error);
        res.status(500).json({ success: false, error: 'Failed to update testimonial' });
    }
});

// DELETE /api/admin/testimonials/:id - Delete testimonial
router.delete('/testimonials/:id', async (req: Request, res: Response) => {
    try {
        await testimonialService.delete(req.params.id);
        res.json({ success: true, message: 'Testimonial deleted' });
    } catch (error) {
        console.error('Error deleting testimonial:', error);
        res.status(500).json({ success: false, error: 'Failed to delete testimonial' });
    }
});

// ================= SETTINGS ADMIN =================

// PUT /api/admin/settings/stats - Update company stats
router.put('/settings/stats', async (req: Request, res: Response) => {
    try {
        const { key, value } = req.body;
        if (!key || !value) {
            return res.status(400).json({ success: false, error: 'Key and value are required' });
        }
        const stat = await settingsService.updateStat(key, value);
        res.json({ success: true, data: stat });
    } catch (error) {
        console.error('Error updating stat:', error);
        res.status(500).json({ success: false, error: 'Failed to update stat' });
    }
});

// PUT /api/admin/settings/general - Update general settings
router.put('/settings/general', async (req: Request, res: Response) => {
    try {
        await settingsService.updateSettings(req.body);
        res.json({ success: true, message: 'Settings updated' });
    } catch (error) {
        console.error('Error updating settings:', error);
        res.status(500).json({ success: false, error: 'Failed to update settings' });
    }
});

export default router;
