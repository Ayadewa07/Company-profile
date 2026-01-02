import { Router, Request, Response } from 'express';
import { quoteService } from '../services/quote.service.js';

const router = Router();

// POST /api/quotes - Submit new quote
router.post('/', async (req: Request, res: Response) => {
    try {
        const { projectTypeKey, name, email, phone, company, budgetRange, timeline, message, featureKeys } = req.body;

        // Validate required fields
        if (!projectTypeKey || !name || !email) {
            return res.status(400).json({
                success: false,
                error: 'Project type, name, and email are required'
            });
        }

        const quote = await quoteService.create({
            projectTypeKey,
            name,
            email,
            phone,
            company,
            budgetRange,
            timeline,
            message,
            featureKeys: featureKeys || [],
        });

        res.status(201).json({ success: true, data: quote });
    } catch (error) {
        console.error('Error creating quote:', error);
        res.status(500).json({ success: false, error: 'Failed to submit quote' });
    }
});

// GET /api/quotes/calculate - Calculate quote price
router.get('/calculate', async (req: Request, res: Response) => {
    try {
        const { projectType, features } = req.query;

        if (!projectType) {
            return res.status(400).json({
                success: false,
                error: 'Project type is required'
            });
        }

        const featureKeys = features ? (features as string).split(',') : [];
        const price = await quoteService.calculatePrice(projectType as string, featureKeys);

        res.json({ success: true, data: { totalPrice: price } });
    } catch (error) {
        console.error('Error calculating quote:', error);
        res.status(500).json({ success: false, error: 'Failed to calculate quote' });
    }
});

export default router;
