import { getCollection } from 'astro:content';

/** Blog posts, newest first. Drafts are left out unless DRAFTS_ENABLED. */
export async function getBlogPosts() {
    const posts = await getCollection('blog', ({ data }) => import.meta.env.DRAFTS_ENABLED || !data.draft);
    return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export async function getPublications() {
    const publications = await getCollection('publications');
    return publications.sort((a, b) => a.id.localeCompare(b.id)).map(entry => entry.data);
}

/** Formats a date as YYYY-MM-DD. */
export const formatDate = (date: Date) => date.toISOString().slice(0, 10);
