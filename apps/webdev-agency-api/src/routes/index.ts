import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';

// Public routes
import teamRoutes from './team.routes.js';
import projectsRoutes from './projects.routes.js';
import blogRoutes from './blog.routes.js';
import servicesRoutes from './services.routes.js';
import quotesRoutes from './quotes.routes.js';
import testimonialsRoutes from './testimonials.routes.js';
import settingsRoutes from './settings.routes.js';
import authRoutes from './auth.routes.js';

// Admin routes
import adminRoutes from './admin.routes.js';

const router = Router();

// Public API routes
router.use('/team', teamRoutes);
router.use('/projects', projectsRoutes);
router.use('/blog', blogRoutes);
router.use('/services', servicesRoutes);
router.use('/quotes', quotesRoutes);
router.use('/testimonials', testimonialsRoutes);
router.use('/settings', settingsRoutes);
router.use('/auth', authRoutes);

// Admin API routes (protected)
router.use('/admin', authMiddleware, adminRoutes);

export default router;
