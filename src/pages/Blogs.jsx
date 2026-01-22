import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { BlogCard } from '../components/common/BlogCard';
import { SectionHeader } from '../components/common/SectionHeader';
import { getBlogs } from '../services/blog.api.js';

/**
 * Blogs - Blog listing page
 * SEO-friendly layout with image-heavy recipe style
 */
export const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getBlogs();
        setBlogs(data);
      } catch (err) {
        setError(err.message || 'Failed to load blogs');
        if (import.meta.env.DEV) {
          console.error('Error fetching blogs:', err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Generate excerpt from content (first 150 characters, strip HTML)
  const getExcerpt = (content) => {
    if (!content) return '';
    const text = content.replace(/<[^>]*>/g, '').trim();
    return text.length > 150 ? text.substring(0, 150) + '...' : text;
  };

  // Get unique categories
  const categories = Array.from(new Set(blogs.map((blog) => blog.category)));

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-amber-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-600 to-emerald-700 text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Health & Cooking Blog
            </h1>
            <p className="text-lg md:text-xl text-amber-50">
              Discover expert tips, health benefits, and cooking guides for premium oils
            </p>
          </div>
        </div>
      </section>

      {/* Blog Listing */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Latest Articles"
            subtitle="Explore our collection of articles about health, wellness, and cooking with premium oils"
          />

          {loading && (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 text-amber-600 animate-spin" />
              <span className="ml-3 text-gray-600">Loading blogs...</span>
            </div>
          )}

          {error && (
            <div className="text-center py-12">
              <p className="text-red-600 text-lg mb-2">Error loading blogs</p>
              <p className="text-gray-600">{error}</p>
            </div>
          )}

          {!loading && !error && (
            <>
              {blogs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">No blog posts available at the moment.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {blogs.map((blog) => (
                    <BlogCard
                      key={blog.id || blog.slug}
                      slug={blog.slug}
                      title={blog.title}
                      image={blog.image}
                      category={blog.category}
                      excerpt={blog.excerpt || getExcerpt(blog.content)}
                    />
                  ))}
                </div>
              )}

              {/* Category Filter Section */}
              {categories.length > 0 && (
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap gap-3 justify-center">
                    <span className="text-gray-600 font-medium">Categories:</span>
                    {categories.map((category) => (
                      <span
                        key={category}
                        className="px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};
