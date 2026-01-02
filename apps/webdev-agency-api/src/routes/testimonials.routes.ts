import { Router, Request, Response } from 'express';
import { testimonialService } from '../services/testimonial.service.js';

const router = Router();

// GET /api/testimonials - Get all testimonials
router.get('/', async (req: Request, res: Response) => {
    try {
        const { type } = req.query;
        let testimonials;

        if (type && (type === 'video' || type === 'text')) {
            testimonials = await testimonialService.getByType(type);
        } else {
            testimonials = await testimonialService.getAll();
        }

        res.json({ success: true, data: testimonials });
    } catch (error) {
        console.error('Error fetching testimonials:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch testimonials' });
    }
});

// GET /api/testimonials/featured - Get featured testimonial
router.get('/featured', async (req: Request, res: Response) => {
    try {
        const testimonial = await testimonialService.getFeatured();
        res.json({ success: true, data: testimonial });
    } catch (error) {
        console.error('Error fetching featured testimonial:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch featured testimonial' });
    }
});

export default router;
