import { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, Loader2 } from 'lucide-react';
import { getBlogBySlug, getBlogsByCategory } from '../services/blog.api.js';
import { BlogCard } from '../components/common/BlogCard';

/**
 * BlogDetails - Individual blog detail page
 * SEO-friendly layout with related posts and image-heavy recipe style
 */
export const BlogDetails = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getBlogBySlug(slug);
        setBlog(data);

        // Fetch related posts if blog found
        if (data && data.category) {
          const related = await getBlogsByCategory(data.category);
          setRelatedPosts(
            related.filter((b) => b.slug !== slug).slice(0, 3)
          );
        }
      } catch (err) {
        setError(err.message || 'Failed to load blog');
        if (import.meta.env.DEV) {
          console.error('Error fetching blog:', err);
        }
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  // Generate excerpt from content
  const getExcerpt = (content) => {
    if (!content) return '';
    const text = content.replace(/<[^>]*>/g, '').trim();
    return text.length > 150 ? text.substring(0, 150) + '...' : text;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-8 md:py-12 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-amber-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading blog...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return <Navigate to="/blogs" replace />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="container mx-auto px-4 pt-8">
        <Link
          to="/blogs"
          className="inline-flex items-center text-gray-600 hover:text-amber-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Blogs
        </Link>
      </div>

      {/* Hero Image Section - Image-heavy recipe style */}
      <section className="mb-8">
        <div className="container mx-auto px-4">
          <div className="w-full h-64 md:h-96 lg:h-[500px] bg-amber-100 rounded-lg overflow-hidden shadow-lg">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                const parent = e.target.parentElement;
                if (parent && !parent.querySelector('.image-placeholder')) {
                  const placeholder = document.createElement('div');
                  placeholder.className = 'image-placeholder w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-200 to-emerald-200 text-gray-700 font-semibold text-lg p-8 text-center';
                  placeholder.textContent = blog.title;
                  parent.appendChild(placeholder);
                }
              }}
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="container mx-auto px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          {/* Article Header */}
          <header className="mb-8">
            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-emerald-700 bg-emerald-100 rounded-full">
                <Tag className="w-4 h-4" />
                {blog.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              {blog.title}
            </h1>

            {/* Meta Information */}
            <div className="flex items-center gap-4 text-gray-600 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time>Published recently</time>
              </div>
              <span>•</span>
              <span>{blog.category}</span>
            </div>
          </header>

          {/* Article Content */}
          <div
            className="blog-content text-gray-700 leading-relaxed space-y-6"
            dangerouslySetInnerHTML={{ __html: blog.content }}
            style={{
              fontSize: '1.125rem',
            }}
          />

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-gray-700 font-medium">Share this article:</span>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm font-medium">
                  Share
                </button>
                <button className="px-4 py-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors text-sm font-medium">
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <section className="bg-gradient-to-b from-amber-50 to-white py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {relatedPosts.map((relatedBlog) => (
                  <BlogCard
                    key={relatedBlog.slug}
                    slug={relatedBlog.slug}
                    title={relatedBlog.title}
                    image={relatedBlog.image}
                    category={relatedBlog.category}
                    excerpt={getExcerpt(relatedBlog.content)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-600 to-emerald-700 text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Our Products
            </h2>
            <p className="text-lg md:text-xl text-amber-50 mb-8">
              Discover the premium oils featured in our articles
            </p>
            <Link
              to="/products"
              className="inline-block px-8 py-3 bg-white text-amber-600 rounded-lg hover:bg-amber-50 transition-colors font-semibold text-lg"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
