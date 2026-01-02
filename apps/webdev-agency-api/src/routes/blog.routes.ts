import { Router, Request, Response } from 'express';
import { blogService } from '../services/blog.service.js';

const router = Router();

// GET /api/blog - Get all published posts
router.get('/', async (req: Request, res: Response) => {
    try {
        const { category, limit, page } = req.query;
        const posts = await blogService.getAll({
            category: category as string,
            limit: limit ? parseInt(limit as string) : undefined,
            page: page ? parseInt(page as string) : undefined,
        });
        res.json({ success: true, data: posts });
    } catch (error) {
        console.error('Error fetching posts:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch posts' });
    }
});

// GET /api/blog/featured - Get featured post
router.get('/featured', async (req: Request, res: Response) => {
    try {
        const post = await blogService.getFeatured();
        res.json({ success: true, data: post });
    } catch (error) {
        console.error('Error fetching featured post:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch featured post' });
    }
});

// GET /api/blog/popular - Get popular posts
router.get('/popular', async (req: Request, res: Response) => {
    try {
        const limit = req.query.limit ? parseInt(req.query.limit as string) : 3;
        const posts = await blogService.getPopular(limit);
        res.json({ success: true, data: posts });
    } catch (error) {
        console.error('Error fetching popular posts:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch popular posts' });
    }
});

// GET /api/blog/categories - Get blog categories
router.get('/categories', async (req: Request, res: Response) => {
    try {
        const categories = await blogService.getCategories();
        res.json({ success: true, data: categories });
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch categories' });
    }
});

// GET /api/blog/:slug - Get post by slug
router.get('/:slug', async (req: Request, res: Response) => {
    try {
        const post = await blogService.getBySlug(req.params.slug);
        if (!post) {
            return res.status(404).json({ success: false, error: 'Post not found' });
        }
        res.json({ success: true, data: post });
    } catch (error) {
        console.error('Error fetching post:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch post' });
    }
});

export default router;
