import { Portfolio } from '../models/Portfolio.js';
import { Section } from '../models/Section.js';
import { asyncHandler, ApiError } from '../middleware/errorHandler.js';

const serializePublicSection = (s) => ({
  key: s.key,
  label: s.label,
  content: s.content,
  order: s.order,
  updatedAt: s.updatedAt,
});

export const getPortfolioBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  const portfolio = await Portfolio.findOne({ slug, isActive: true }).lean();
  if (!portfolio) throw new ApiError(404, 'Portfolio not found');

  const sections = await Section.find({ portfolio: portfolio._id, isPublished: true })
    .sort({ order: 1, createdAt: 1 })
    .lean();

  return res.json({
    success: true,
    data: {
      slug: portfolio.slug,
      name: portfolio.name,
      config: portfolio.settings || {},
      sections: sections.map(serializePublicSection),
    },
  });
});

export const getPortfolioSectionBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  const key = String(req.params.key || '').trim().toLowerCase();

  const portfolio = await Portfolio.findOne({ slug, isActive: true }).lean();
  if (!portfolio) throw new ApiError(404, 'Portfolio not found');

  const section = await Section.findOne({
    portfolio: portfolio._id,
    key,
    isPublished: true,
  }).lean();
  if (!section) throw new ApiError(404, `Section "${key}" not found`);

  return res.json({
    success: true,
    data: serializePublicSection(section),
  });
});
