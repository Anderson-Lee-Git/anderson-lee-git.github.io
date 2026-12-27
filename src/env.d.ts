interface ImportMetaEnv {
    /** Whether the blog routes are built; set by the blog integration in astro.config.mjs. */
    readonly BLOG_ENABLED: boolean;
    /** Folder the blog posts are loaded from; set alongside BLOG_ENABLED. */
    readonly BLOG_DIR: string;
}
