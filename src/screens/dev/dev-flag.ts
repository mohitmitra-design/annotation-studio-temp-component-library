/*
 * Dev section switch (Mohit, 15 Dec 2026). On in `npm run dev`; off in production builds unless the build sets
 * VITE_DEV_SECTION=true (for example a Vercel preview the team reviews). When off, the sidebar has no Dev group and the
 * /dev routes don't exist, so nothing here reaches annotators. Rules: AGENTS.md, "Dev section".
 */
export const DEV_SECTION = import.meta.env.DEV || import.meta.env.VITE_DEV_SECTION === "true"
