import { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  Save,
  AlertCircle,
  FileText,
  Loader2,
  Eye,
  Calendar,
  Tag,
  Bold,
  Italic,
  Underline,
  List,
} from 'lucide-react';
import {
  getAdminBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from '../../services/blog.api';

/**
 * Blogs - Blog management page
 * Handles listing, creating, editing, and deleting blogs
 */
export const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const contentEditableRef = useRef(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    category: '',
    image: '',
    excerpt: '',
    metaDescription: '',
    metaKeywords: '',
    isPublished: false,
  });

  const [formErrors, setFormErrors] = useState({});
  const [slugPreview, setSlugPreview] = useState('');

  /**
   * Generate slug from title
   */
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  /**
   * Fetch blogs
   */
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getAdminBlogs();
      setBlogs(result.blogs || []);
    } catch (err) {
      console.error('Fetch blogs error:', err);
      setError(err.message || 'Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  /**
   * Filter blogs by search term
   */
  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /**
   * Open add modal
   */
  const handleAdd = () => {
    setEditingBlog(null);
    setFormData({
      title: '',
      slug: '',
      content: '',
      category: '',
      image: '',
      excerpt: '',
      metaDescription: '',
      metaKeywords: '',
      isPublished: false,
    });
    setSlugPreview('');
    setFormErrors({});
    setShowModal(true);
    // Reset contentEditable after modal opens
    setTimeout(() => {
      if (contentEditableRef.current) {
        contentEditableRef.current.innerHTML = '';
      }
    }, 100);
  };

  /**
   * Open edit modal
   */
  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title || '',
      slug: blog.slug || '',
      content: blog.content || '',
      category: blog.category || '',
      image: blog.image || '',
      excerpt: blog.excerpt || '',
      metaDescription: blog.metaDescription || '',
      metaKeywords: blog.metaKeywords || '',
      isPublished: blog.isPublished || false,
    });
    setSlugPreview(blog.slug || '');
    setFormErrors({});
    setShowModal(true);
    // Set contentEditable content after modal opens
    setTimeout(() => {
      if (contentEditableRef.current) {
        contentEditableRef.current.innerHTML = blog.content || '';
      }
    }, 100);
  };

  /**
   * Handle title change and auto-generate slug preview
   */
  const handleTitleChange = (title) => {
    setFormData((prev) => ({
      ...prev,
      title,
      slug: editingBlog ? prev.slug : generateSlug(title),
    }));
    setSlugPreview(generateSlug(title));
  };

  /**
   * Handle content change from contentEditable
   */
  const handleContentChange = () => {
    if (contentEditableRef.current) {
      setFormData((prev) => ({
        ...prev,
        content: contentEditableRef.current.innerHTML,
      }));
    }
  };

  /**
   * Format text in content editor
   */
  const formatText = (command, value = null) => {
    document.execCommand(command, false, value);
    contentEditableRef.current?.focus();
    handleContentChange();
  };

  /**
   * Validate form
   */
  const validateForm = () => {
    const errors = {};

    if (!formData.title.trim()) {
      errors.title = 'Blog title is required';
    } else if (formData.title.length > 300) {
      errors.title = 'Blog title must be 300 characters or less';
    }

    if (!formData.slug.trim()) {
      errors.slug = 'Blog slug is required';
    } else if (formData.slug.length > 200) {
      errors.slug = 'Blog slug must be 200 characters or less';
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      errors.slug = 'Slug must contain only lowercase letters, numbers, and hyphens';
    }

    if (!formData.content.trim()) {
      errors.content = 'Blog content is required';
    }

    if (!formData.category.trim()) {
      errors.category = 'Blog category is required';
    } else if (formData.category.length > 100) {
      errors.category = 'Category must be 100 characters or less';
    }

    if (formData.image && formData.image.length > 500) {
      errors.image = 'Image URL must be 500 characters or less';
    }

    if (formData.metaDescription && formData.metaDescription.length > 500) {
      errors.metaDescription = 'Meta description must be 500 characters or less';
    }

    if (formData.metaKeywords && formData.metaKeywords.length > 500) {
      errors.metaKeywords = 'Meta keywords must be 500 characters or less';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Get content from contentEditable
    if (contentEditableRef.current) {
      setFormData((prev) => ({
        ...prev,
        content: contentEditableRef.current.innerHTML,
      }));
    }

    // Small delay to ensure state is updated
    await new Promise((resolve) => setTimeout(resolve, 10));

    if (!validateForm()) {
      return;
    }

    try {
      setSubmitting(true);
      const blogData = {
        ...formData,
        content: contentEditableRef.current?.innerHTML || formData.content,
      };

      if (editingBlog) {
        await updateBlog(editingBlog.id, blogData);
      } else {
        await createBlog(blogData);
      }

      await fetchBlogs();
      setShowModal(false);
      setFormErrors({});
    } catch (err) {
      console.error('Submit error:', err);
      if (err.errors && Array.isArray(err.errors)) {
        const fieldErrors = {};
        err.errors.forEach((error) => {
          if (error.field) {
            fieldErrors[error.field] = error.message;
          }
        });
        setFormErrors(fieldErrors);
      } else {
        setFormErrors({ submit: err.message || 'Failed to save blog' });
      }
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Handle delete
   */
  const handleDelete = async () => {
    if (!deleteConfirm) return;

    try {
      setSubmitting(true);
      await deleteBlog(deleteConfirm.id);
      await fetchBlogs();
      setDeleteConfirm(null);
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.message || 'Failed to delete blog');
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Format date for display
   */
  const formatDate = (dateString) => {
    if (!dateString) return 'Not published';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Blogs</h1>
            <p className="text-gray-600 mt-1">Manage your blog posts</p>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center px-4 py-2 bg-brand-primary text-white rounded-lg hover:bg-[#007aa3] transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Blog
          </button>
        </div>

        {/* Error banner */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-red-800">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-600 hover:text-red-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search blogs by title, slug, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Blogs Table */}
        {loading ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-brand-primary mx-auto mb-4" />
            <p className="text-gray-600">Loading blogs...</p>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              {searchTerm ? 'No blogs found matching your search' : 'No blogs yet'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Blog Post
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Published
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredBlogs.map((blog) => (
                    <tr key={blog.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-start">
                          {blog.image && (
                            <img
                              src={blog.image}
                              alt={blog.title}
                              className="h-12 w-20 rounded object-cover mr-3 flex-shrink-0"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">
                              {blog.title}
                            </div>
                            <div className="text-sm text-gray-500 font-mono truncate">
                              {blog.slug}
                            </div>
                            {blog.excerpt && (
                              <div className="text-xs text-gray-400 mt-1 line-clamp-2">
                                {blog.excerpt}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          <Tag className="h-3 w-3 mr-1" />
                          {blog.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            blog.isPublished
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {blog.isPublished ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(blog.publishedAt)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {blog.viewCount || 0}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(blog)}
                            className="text-brand-primary hover:text-[#007aa3] transition-colors"
                            title="Edit"
                          >
                            <Edit className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(blog)}
                            className="text-red-600 hover:text-red-800 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingBlog ? 'Edit Blog' : 'Add New Blog'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {formErrors.submit && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-sm text-red-800">{formErrors.submit}</p>
                  </div>
                )}

                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">Basic Information</h3>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Blog Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.title ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter blog title"
                    />
                    {formErrors.title && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.title}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Slug <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={formData.slug}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, slug: e.target.value.toLowerCase() }))
                        }
                        className={`flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary font-mono text-sm ${
                          formErrors.slug ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="blog-slug"
                      />
                      {!editingBlog && slugPreview && slugPreview !== formData.slug && (
                        <button
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, slug: slugPreview }));
                          }}
                          className="px-3 py-2 text-sm text-brand-primary hover:bg-brand-primary hover:text-white border border-brand-primary rounded-lg transition-colors"
                          title="Use preview slug"
                        >
                          Use Preview
                        </button>
                      )}
                    </div>
                    {!editingBlog && slugPreview && (
                      <p className="mt-1 text-xs text-gray-500">
                        Preview: <span className="font-mono">{slugPreview}</span>
                      </p>
                    )}
                    {formErrors.slug && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.slug}</p>
                    )}
                    <p className="mt-1 text-xs text-gray-500">
                      Auto-generated from title. Only lowercase letters, numbers, and hyphens.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, category: e.target.value }))
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.category ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="e.g., Health, Recipes, News"
                    />
                    {formErrors.category && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.category}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Featured Image URL
                    </label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, image: e.target.value }))
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.image ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="https://example.com/image.jpg"
                    />
                    {formErrors.image && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.image}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Excerpt
                    </label>
                    <textarea
                      value={formData.excerpt}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, excerpt: e.target.value }))
                      }
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      placeholder="Short summary of the blog post"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Brief summary displayed in blog listings
                    </p>
                  </div>
                </div>

                {/* Content Editor */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">Content</h3>
                    <div className="flex items-center gap-1 border border-gray-300 rounded-lg p-1">
                      <button
                        type="button"
                        onClick={() => formatText('bold')}
                        className="p-2 hover:bg-gray-100 rounded transition-colors"
                        title="Bold"
                      >
                        <Bold className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => formatText('italic')}
                        className="p-2 hover:bg-gray-100 rounded transition-colors"
                        title="Italic"
                      >
                        <Italic className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => formatText('underline')}
                        className="p-2 hover:bg-gray-100 rounded transition-colors"
                        title="Underline"
                      >
                        <Underline className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => formatText('insertUnorderedList')}
                        className="p-2 hover:bg-gray-100 rounded transition-colors"
                        title="Bullet List"
                      >
                        <List className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div
                    ref={contentEditableRef}
                    contentEditable
                    onInput={handleContentChange}
                    onBlur={handleContentChange}
                    className={`min-h-[300px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                      formErrors.content ? 'border-red-300' : 'border-gray-300'
                    }`}
                    style={{
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    }}
                    data-placeholder="Write your blog content here... You can use HTML tags or the formatting buttons above."
                  />
                  {formErrors.content && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.content}</p>
                  )}
                  <p className="text-xs text-gray-500">
                    HTML content is supported. Use formatting buttons or type HTML directly.
                  </p>
                </div>

                {/* SEO Fields */}
                <div className="space-y-4 border-t border-gray-200 pt-4">
                  <h3 className="text-lg font-medium text-gray-900">SEO Settings</h3>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meta Description
                    </label>
                    <textarea
                      value={formData.metaDescription}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, metaDescription: e.target.value }))
                      }
                      rows={2}
                      maxLength={500}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.metaDescription ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Brief description for search engines (max 500 characters)"
                    />
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-gray-500">
                        Recommended: 150-160 characters for best SEO results
                      </p>
                      <p className="text-xs text-gray-500">
                        {formData.metaDescription.length}/500
                      </p>
                    </div>
                    {formErrors.metaDescription && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.metaDescription}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meta Keywords
                    </label>
                    <input
                      type="text"
                      value={formData.metaKeywords}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, metaKeywords: e.target.value }))
                      }
                      maxLength={500}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.metaKeywords ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="keyword1, keyword2, keyword3 (comma-separated)"
                    />
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-gray-500">
                        Comma-separated keywords for SEO
                      </p>
                      <p className="text-xs text-gray-500">
                        {formData.metaKeywords.length}/500
                      </p>
                    </div>
                    {formErrors.metaKeywords && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.metaKeywords}</p>
                    )}
                  </div>
                </div>

                {/* Settings */}
                <div className="space-y-4 border-t border-gray-200 pt-4">
                  <h3 className="text-lg font-medium text-gray-900">Publishing</h3>

                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.isPublished}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, isPublished: e.target.checked }))
                      }
                      className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">Publish this blog post</span>
                  </label>
                </div>

                {/* Form Actions */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center px-4 py-2 bg-brand-primary text-white rounded-lg hover:bg-[#007aa3] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        {editingBlog ? 'Update Blog' : 'Create Blog'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-3 flex-1">
                  <h3 className="text-lg font-medium text-gray-900">Delete Blog</h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Are you sure you want to delete <strong>{deleteConfirm.title}</strong>? This
                      action cannot be undone.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteConfirm(null)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={submitting}
                  className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
  );
};
