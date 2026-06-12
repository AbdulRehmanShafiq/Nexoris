import { useParams, Link } from 'react-router';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { trpc } from '@/providers/trpc';
import { asset } from '@/lib/asset';
import { fallbackBlogPosts } from '@/lib/fallback-content';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const postQuery = trpc.content.blog.getBySlug.useQuery({ slug: slug || '' });
  const post = postQuery.data ?? fallbackBlogPosts.find((p) => p.slug === slug);

  if (postQuery.isLoading && !post) {
    return (
      <div className="bg-[#050505] min-h-screen flex items-center justify-center">
        <div className="text-[#94a3b8] text-sm">Loading...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="bg-[#050505] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <Link to="/blog" className="text-[#3b82f6] hover:underline text-sm">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const categories: string[] = post.categories ? JSON.parse(post.categories as string) : [];
  const tags: string[] = post.tags ? JSON.parse(post.tags as string) : [];

  return (
    <div className="bg-[#050505] min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative w-full pt-32 pb-12 px-6 lg:px-12">
        <Link to="/blog" className="inline-flex items-center gap-2 text-xs text-[#94a3b8] hover:text-[#3b82f6] transition-colors mb-8">
          <ArrowLeft size={14} />
          BACK TO BLOG
        </Link>
        <div className="flex flex-wrap gap-3 mb-4">
          {categories.map((cat) => (
            <span key={cat} className="text-[10px] tracking-[2px] text-[#3b82f6] uppercase border border-[#3b82f6]/30 px-3 py-1">
              {cat}
            </span>
          ))}
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-[-2px] leading-[0.95] max-w-4xl">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 mt-6 text-[#94a3b8]">
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            <span className="text-xs tracking-[1px]">
              {post.createdAt ? new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''}
            </span>
          </div>
        </div>
      </section>

      {/* Cover Image */}
      <section className="w-full px-6 lg:px-12 pb-12">
        <div className="w-full aspect-[21/9] overflow-hidden">
          <img
            src={asset(post.coverImage || '/images/port1.jpg')}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Content */}
      <section className="w-full px-6 lg:px-12 pb-32">
        <div className="max-w-3xl mx-auto">
          {post.excerpt && (
            <p className="text-xl text-[#94a3b8] leading-relaxed mb-8 italic">
              {post.excerpt}
            </p>
          )}
          <div className="prose prose-invert prose-lg max-w-none">
            {post.content ? (
              <div className="text-white/90 leading-[1.8] whitespace-pre-wrap">
                {post.content}
              </div>
            ) : (
              <p className="text-[#94a3b8]">Full article content coming soon.</p>
            )}
          </div>
          {tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-white/5">
              <div className="flex items-center gap-2 flex-wrap">
                <Tag size={14} className="text-[#94a3b8]" />
                {tags.map((tag) => (
                  <span key={tag} className="text-xs text-[#94a3b8] bg-white/5 px-2 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
