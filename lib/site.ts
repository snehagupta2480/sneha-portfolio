const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Vercel sets the host automatically, so links and previews work on any domain. */
export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
