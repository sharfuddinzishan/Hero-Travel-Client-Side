// Server link. In Netlify set VITE_API_URL to the server site link + /api
// Small size image for fast loading
export const smallImage = (url, width = 600) => {
    if (!url) return url;
    if (url.includes('images.unsplash.com')) {
        return url.split('?')[0] + `?w=${width}&q=60&auto=format&fit=crop`;
    }
    return url;
};

export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace(/\/$/, '');
