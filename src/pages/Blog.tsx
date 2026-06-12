import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { trpc } from '@/providers/trpc';
import { asset } from '@/lib/asset';
import { fallbackBlogPosts } from '@/lib/fallback-content';
import { Link } from 'react-router';
import { ArrowRight, Calendar } from 'lucide-react';

export default function Blog() {
  const postsQuery = trpc.content.blog.list.useQuery();
  const posts = postsQuery.data?.length ? postsQuery.data : fallbackBlogPosts;

  return (
    <div className="bg-[#050505] min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative w-full pt-32 pb-20 px-6 lg:px-12">
        <p className="text-[11px] tracking-[3px] text-[#94a3b8] font-mono uppercase mb-4">Insights</p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-[-2px] leading-[0.95]">
          OUR <span className="text-gradient">BLOG</span>
        </h1>
        <p className="mt-6 text-lg text-[#94a3b8] max-w-xl leading-relaxed">
          Thoughts on design, development, Web3, and the future of digital products.
        </p>
      </section>

      {/* Blog Grid */}
      <section className="w-full px-6 lg:px-12 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => {
            const categories: string[] = post.categories ? JSON.parse(post.categories as string) : [];
            return (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-[#111827]/20 border border-white/5 hover:border-[#3b82f6]/30 transition-all duration-500 overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={asset(post.coverImage || '/images/port1.jpg')}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    {categories.map((cat) => (
                      <span key={cat} className="text-[10px] tracking-[1px] text-[#3b82f6] uppercase">
                        {cat}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-[#3b82f6] transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    <Calendar size={12} />
                    <span className="text-[11px] tracking-[1px]">
                      {post.createdAt ? new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
