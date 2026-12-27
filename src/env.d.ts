interface ImportMetaEnv {
    /** Whether the blog routes are built; set by the blog integration in astro.config.mjs. */
    readonly BLOG_ENABLED: boolean;
    /** Whether draft posts are included; set alongside BLOG_ENABLED. */
    readonly DRAFTS_ENABLED: boolean;
}
