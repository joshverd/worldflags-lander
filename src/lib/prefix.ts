/**
 * In production the built site lives in the `site/` folder of the flags bucket,
 * so everything except `/` itself is requested from under /site.
 */
export const SITE_PREFIX = process.env.NODE_ENV === "production" ? "/site" : "";
