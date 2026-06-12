import { createRouter, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { services, projects, testimonials, faqs, blogPosts, leads, siteSettings } from "../db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { z } from "zod";

export const adminRouter = createRouter({
  // ── Dashboard Stats ─────────────────────────────────────────
  stats: adminQuery.query(async () => {
    const db = getDb();
    const totalLeads = await db.select({ count: sql<number>`count(*)` }).from(leads);
    const newLeads = await db.select({ count: sql<number>`count(*)` }).from(leads).where(eq(leads.status, "new"));
    const totalProjects = await db.select({ count: sql<number>`count(*)` }).from(projects);
    const totalPosts = await db.select({ count: sql<number>`count(*)` }).from(blogPosts);
    const totalTestimonials = await db.select({ count: sql<number>`count(*)` }).from(testimonials);
    return {
      totalLeads: totalLeads[0]?.count || 0,
      newLeads: newLeads[0]?.count || 0,
      totalProjects: totalProjects[0]?.count || 0,
      totalPosts: totalPosts[0]?.count || 0,
      totalTestimonials: totalTestimonials[0]?.count || 0,
    };
  }),

  // ── Leads Management ────────────────────────────────────────
  leads: createRouter({
    list: adminQuery.query(async () => {
      const db = getDb();
      return db.select().from(leads).orderBy(desc(leads.createdAt));
    }),
    updateStatus: adminQuery
      .input(z.object({ id: z.number(), status: z.enum(["new", "read", "contacted", "closed"]) }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.update(leads).set({ status: input.status }).where(eq(leads.id, input.id));
        return { success: true };
      }),
    delete: adminQuery
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.delete(leads).where(eq(leads.id, input.id));
        return { success: true };
      }),
  }),

  // ── Services Management ─────────────────────────────────────
  services: createRouter({
    list: adminQuery.query(async () => {
      const db = getDb();
      return db.select().from(services).orderBy(services.order);
    }),
    create: adminQuery
      .input(z.object({
        title: z.string(),
        slug: z.string(),
        summary: z.string().optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        features: z.string().optional(),
        ctaLabel: z.string().optional(),
        order: z.number().default(0),
        published: z.boolean().default(true),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.insert(services).values(input);
        return { success: true };
      }),
    update: adminQuery
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        slug: z.string().optional(),
        summary: z.string().optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        features: z.string().optional(),
        ctaLabel: z.string().optional(),
        order: z.number().optional(),
        published: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        const { id, ...data } = input;
        await db.update(services).set(data).where(eq(services.id, id));
        return { success: true };
      }),
    delete: adminQuery
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.delete(services).where(eq(services.id, input.id));
        return { success: true };
      }),
  }),

  // ── Projects Management ─────────────────────────────────────
  projects: createRouter({
    list: adminQuery.query(async () => {
      const db = getDb();
      return db.select().from(projects).orderBy(desc(projects.createdAt));
    }),
    create: adminQuery
      .input(z.object({
        title: z.string(),
        slug: z.string(),
        category: z.string().optional(),
        clientName: z.string().optional(),
        challenge: z.string().optional(),
        solution: z.string().optional(),
        results: z.string().optional(),
        screenshots: z.string().optional(),
        techStack: z.string().optional(),
        published: z.boolean().default(true),
        featured: z.boolean().default(false),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.insert(projects).values(input);
        return { success: true };
      }),
    update: adminQuery
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        slug: z.string().optional(),
        category: z.string().optional(),
        clientName: z.string().optional(),
        challenge: z.string().optional(),
        solution: z.string().optional(),
        results: z.string().optional(),
        screenshots: z.string().optional(),
        techStack: z.string().optional(),
        published: z.boolean().optional(),
        featured: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        const { id, ...data } = input;
        await db.update(projects).set(data).where(eq(projects.id, id));
        return { success: true };
      }),
    delete: adminQuery
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.delete(projects).where(eq(projects.id, input.id));
        return { success: true };
      }),
  }),

  // ── Testimonials Management ─────────────────────────────────
  testimonials: createRouter({
    list: adminQuery.query(async () => {
      const db = getDb();
      return db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
    }),
    create: adminQuery
      .input(z.object({
        name: z.string(),
        role: z.string().optional(),
        company: z.string().optional(),
        quote: z.string(),
        rating: z.number().default(5),
        featured: z.boolean().default(false),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.insert(testimonials).values(input);
        return { success: true };
      }),
    delete: adminQuery
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.delete(testimonials).where(eq(testimonials.id, input.id));
        return { success: true };
      }),
  }),

  // ── FAQs Management ─────────────────────────────────────────
  faqs: createRouter({
    list: adminQuery.query(async () => {
      const db = getDb();
      return db.select().from(faqs).orderBy(faqs.order);
    }),
    create: adminQuery
      .input(z.object({
        question: z.string(),
        answer: z.string(),
        order: z.number().default(0),
        published: z.boolean().default(true),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.insert(faqs).values(input);
        return { success: true };
      }),
    update: adminQuery
      .input(z.object({
        id: z.number(),
        question: z.string().optional(),
        answer: z.string().optional(),
        order: z.number().optional(),
        published: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        const { id, ...data } = input;
        await db.update(faqs).set(data).where(eq(faqs.id, id));
        return { success: true };
      }),
    delete: adminQuery
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.delete(faqs).where(eq(faqs.id, input.id));
        return { success: true };
      }),
  }),

  // ── Blog Posts Management ───────────────────────────────────
  blog: createRouter({
    list: adminQuery.query(async () => {
      const db = getDb();
      return db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
    }),
    create: adminQuery
      .input(z.object({
        title: z.string(),
        slug: z.string(),
        excerpt: z.string().optional(),
        content: z.string().optional(),
        coverImage: z.string().optional(),
        categories: z.string().optional(),
        tags: z.string().optional(),
        published: z.boolean().default(false),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.insert(blogPosts).values(input);
        return { success: true };
      }),
    update: adminQuery
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        slug: z.string().optional(),
        excerpt: z.string().optional(),
        content: z.string().optional(),
        coverImage: z.string().optional(),
        categories: z.string().optional(),
        tags: z.string().optional(),
        published: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        const { id, ...data } = input;
        await db.update(blogPosts).set(data).where(eq(blogPosts.id, id));
        return { success: true };
      }),
    delete: adminQuery
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.delete(blogPosts).where(eq(blogPosts.id, input.id));
        return { success: true };
      }),
  }),
});
