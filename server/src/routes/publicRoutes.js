import { Router } from 'express';
import { getPortfolioBySlug, getPortfolioSectionBySlug } from '../controllers/publicController.js';

const router = Router();

router.get('/portfolio/:slug', getPortfolioBySlug);
router.get('/portfolio/:slug/section/:key', getPortfolioSectionBySlug);

export default router;
