export const API_URL = '';
export const API_KEY = '';
export const PORTFOLIO_SLUG = 'gabrial-deora';
export const CMS_UPDATE_CHANNEL = 'portfolio_cms_updates';

export function resolveAssetUrl(url) {
  if (!url) return '/hero.png';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/')) {
    return url;
  }
  return `/${url}`;
}

export const api = {
  portfolio: {
    get: async () => null,
    getSection: async () => null,
  },
  public: {
    getPortfolioByKey: async () => null,
    getSectionByKey: async () => null,
    getPortfolioBySlug: async () => null,
    getSectionBySlug: async () => null,
  },
};
