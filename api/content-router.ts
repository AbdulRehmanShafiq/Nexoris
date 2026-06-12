import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { services, projects, testimonials, faqs, blogPosts, siteSettings, leads } from "../db/schema";
import { eq, desc, and } from "drizzle-orm";
import { z } from "zod";

export const contentRouter = createRouter({
  // ── Services ────────────────────────────────────────────────
  services: createRouter({
    list: publicQuery.query(async () => {
      const db = getDb();
      return db.select().from(services).where(eq(services.published, true)).orderBy(services.order);
    }),
    getBySlug: publicQuery
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const db = getDb();
        const rows = await db.select().from(services).where(eq(services.slug, input.slug));
        return rows[0] || null;
      }),
  }),

  // ── Projects ────────────────────────────────────────────────
  projects: createRouter({
    list: publicQuery.query(async () => {
      const db = getDb();
      return db.select().from(projects).where(eq(projects.published, true)).orderBy(desc(projects.createdAt));
    }),
    featured: publicQuery.query(async () => {
      const db = getDb();
      return db.select().from(projects)
        .where(and(eq(projects.published, true), eq(projects.featured, true)))
        .orderBy(desc(projects.createdAt));
    }),
    getBySlug: publicQuery
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const db = getDb();
        const rows = await db.select().from(projects).where(eq(projects.slug, input.slug));
        return rows[0] || null;
      }),
  }),

  // ── Testimonials ────────────────────────────────────────────
  testimonials: createRouter({
    list: publicQuery.query(async () => {
      const db = getDb();
      return db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
    }),
    featured: publicQuery.query(async () => {
      const db = getDb();
      return db.select().from(testimonials).where(eq(testimonials.featured, true));
    }),
  }),

  // ── FAQs ────────────────────────────────────────────────────
  faqs: createRouter({
    list: publicQuery.query(async () => {
      const db = getDb();
      return db.select().from(faqs).where(eq(faqs.published, true)).orderBy(faqs.order);
    }),
  }),

  // ── Blog Posts ──────────────────────────────────────────────
  blog: createRouter({
    list: publicQuery.query(async () => {
      const db = getDb();
      return db.select().from(blogPosts).where(eq(blogPosts.published, true)).orderBy(desc(blogPosts.createdAt));
    }),
    getBySlug: publicQuery
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const db = getDb();
        const rows = await db.select().from(blogPosts).where(eq(blogPosts.slug, input.slug));
        return rows[0] || null;
      }),
  }),

  // ── Leads ───────────────────────────────────────────────────
  leads: createRouter({
    create: publicQuery
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        company: z.string().optional(),
        projectType: z.string().optional(),
        budget: z.string().optional(),
        message: z.string().optional(),
        source: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.insert(leads).values({
          ...input,
          status: "new",
        });
        return { success: true };
      }),
  }),

  // ── Site Settings ───────────────────────────────────────────
  settings: createRouter({
    list: publicQuery.query(async () => {
      const db = getDb();
      return db.select().from(siteSettings);
    }),
    get: publicQuery
      .input(z.object({ key: z.string() }))
      .query(async ({ input }) => {
        const db = getDb();
        const rows = await db.select().from(siteSettings).where(eq(siteSettings.key, input.key));
        return rows[0]?.value || null;
      }),
  }),
});
