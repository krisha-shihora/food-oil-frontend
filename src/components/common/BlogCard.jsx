import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';

/**
 * BlogCard - Reusable blog card component for blog listings
 * Image-heavy recipe style with SEO-friendly structure
 * 
 * @param {Object} props - Component props
 * @param {string} props.slug - Blog slug for routing
 * @param {string} props.title - Blog title
 * @param {string} props.image - Blog image URL
 * @param {string} props.category - Blog category
 * @param {string} props.excerpt - Blog excerpt (optional, will be generated from content if not provided)
 */
export const BlogCard = ({ slug, title, image, category, excerpt }) => {
  return (
    <article className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
      <Link to={`/blogs/${slug}`} className="block">
        {/* Image Section - Image-heavy style */}
        <div className="w-full h-64 bg-amber-100 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              const parent = e.target.parentElement;
              if (parent && !parent.querySelector('.image-placeholder')) {
                const placeholder = document.createElement('div');
                placeholder.className = 'image-placeholder w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-200 to-emerald-200 text-gray-700 font-semibold text-sm p-4 text-center';
                placeholder.textContent = title;
                parent.appendChild(placeholder);
              }
            }}
          />
        </div>

        {/* Content Section */}
        <div className="p-6">
          {/* Category Badge */}
          <div className="mb-3">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-full">
              {category}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors line-clamp-2">
            {title}
          </h2>

          {/* Excerpt */}
          {excerpt && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
              {excerpt}
            </p>
          )}

          {/* Read More Link */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-emerald-700 hover:text-emerald-800 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
              Read More
              <ArrowRight className="w-4 h-4" />
            </span>
            <div className="flex items-center text-gray-500 text-xs">
              <Calendar className="w-4 h-4 mr-1" />
              <time>Recent</time>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
};
