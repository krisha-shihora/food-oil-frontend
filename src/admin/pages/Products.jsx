import { useState, useEffect } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  Save,
  AlertCircle,
  CheckCircle2,
  Package,
  Loader2,
} from 'lucide-react';
import {
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../../services/product.api';

/**
 * Products - Product management page
 * Handles listing, creating, editing, and deleting products
 */
export const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    image: '',
    benefits: [],
    usage: [],
    nutrition: [],
    packSizes: [],
    isFeatured: false,
    isActive: true,
    sortOrder: 0,
  });

  const [formErrors, setFormErrors] = useState({});
  const [arrayFields, setArrayFields] = useState({
    benefits: [''],
    usage: [''],
    nutrition: [{ label: '', value: '' }],
    packSizes: [{ size: '', price: '' }],
  });

  /**
   * Generate slug from name
   */
  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  /**
   * Fetch products
   */
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getAdminProducts();
      setProducts(result.products || []);
    } catch (err) {
      console.error('Fetch products error:', err);
      setError(err.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /**
   * Filter products by search term
   */
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /**
   * Open add modal
   */
  const handleAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      slug: '',
      description: '',
      image: '',
      benefits: [],
      usage: [],
      nutrition: [],
      packSizes: [],
      isFeatured: false,
      isActive: true,
      sortOrder: 0,
    });
    setArrayFields({
      benefits: [''],
      usage: [''],
      nutrition: [{ label: '', value: '' }],
      packSizes: [{ size: '', price: '' }],
    });
    setFormErrors({});
    setShowModal(true);
  };

  /**
   * Open edit modal
   */
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      slug: product.slug || '',
      description: product.description || '',
      image: product.image || '',
      benefits: product.benefits || [],
      usage: product.usage || [],
      nutrition: product.nutrition || [],
      packSizes: product.packSizes || [],
      isFeatured: product.isFeatured || false,
      isActive: product.isActive !== undefined ? product.isActive : true,
      sortOrder: product.sortOrder || 0,
    });
    setArrayFields({
      benefits: product.benefits?.length > 0 ? product.benefits : [''],
      usage: product.usage?.length > 0 ? product.usage : [''],
      nutrition:
        product.nutrition?.length > 0
          ? product.nutrition
          : [{ label: '', value: '' }],
      packSizes:
        product.packSizes?.length > 0
          ? product.packSizes
          : [{ size: '', price: '' }],
    });
    setFormErrors({});
    setShowModal(true);
  };

  /**
   * Handle name change and auto-generate slug
   */
  const handleNameChange = (name) => {
    setFormData((prev) => ({
      ...prev,
      name,
      slug: editingProduct ? prev.slug : generateSlug(name),
    }));
  };

  /**
   * Validate form
   */
  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Product name is required';
    } else if (formData.name.length > 200) {
      errors.name = 'Product name must be 200 characters or less';
    }

    if (!formData.slug.trim()) {
      errors.slug = 'Product slug is required';
    } else if (formData.slug.length > 100) {
      errors.slug = 'Product slug must be 100 characters or less';
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      errors.slug = 'Slug must contain only lowercase letters, numbers, and hyphens';
    }

    if (!formData.description.trim()) {
      errors.description = 'Product description is required';
    }

    if (formData.image && formData.image.length > 500) {
      errors.image = 'Image URL must be 500 characters or less';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  /**
   * Prepare array fields for submission
   */
  const prepareArrayFields = () => {
    const benefits = arrayFields.benefits.filter((b) => b.trim() !== '');
    const usage = arrayFields.usage.filter((u) => u.trim() !== '');
    const nutrition = arrayFields.nutrition.filter(
      (n) => n.label.trim() !== '' && n.value.trim() !== ''
    );
    const packSizes = arrayFields.packSizes.filter(
      (p) => p.size.trim() !== '' && p.price.trim() !== ''
    );

    return { benefits, usage, nutrition, packSizes };
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setSubmitting(true);
      const { benefits, usage, nutrition, packSizes } = prepareArrayFields();

      const productData = {
        ...formData,
        benefits,
        usage,
        nutrition,
        packSizes,
        sortOrder: parseInt(formData.sortOrder) || 0,
      };

      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
      } else {
        await createProduct(productData);
      }

      await fetchProducts();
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
        setFormErrors({ submit: err.message || 'Failed to save product' });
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
      await deleteProduct(deleteConfirm.id);
      await fetchProducts();
      setDeleteConfirm(null);
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.message || 'Failed to delete product');
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Update array field
   */
  const updateArrayField = (field, index, value) => {
    setArrayFields((prev) => {
      const newArray = [...prev[field]];
      if (field === 'nutrition') {
        newArray[index] = { ...newArray[index], ...value };
      } else if (field === 'packSizes') {
        newArray[index] = { ...newArray[index], ...value };
      } else {
        newArray[index] = value;
      }
      return { ...prev, [field]: newArray };
    });
  };

  /**
   * Add array field item
   */
  const addArrayFieldItem = (field) => {
    setArrayFields((prev) => {
      const newArray = [...prev[field]];
      if (field === 'nutrition') {
        newArray.push({ label: '', value: '' });
      } else if (field === 'packSizes') {
        newArray.push({ size: '', price: '' });
      } else {
        newArray.push('');
      }
      return { ...prev, [field]: newArray };
    });
  };

  /**
   * Remove array field item
   */
  const removeArrayFieldItem = (field, index) => {
    setArrayFields((prev) => {
      const newArray = [...prev[field]];
      newArray.splice(index, 1);
      if (newArray.length === 0) {
        if (field === 'nutrition') {
          newArray.push({ label: '', value: '' });
        } else if (field === 'packSizes') {
          newArray.push({ size: '', price: '' });
        } else {
          newArray.push('');
        }
      }
      return { ...prev, [field]: newArray };
    });
  };

  return (
    <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Products</h1>
            <p className="text-gray-600 mt-1">Manage your product catalog</p>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center px-4 py-2 bg-brand-primary text-white rounded-lg hover:bg-[#007aa3] transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Product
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
              placeholder="Search products by name or slug..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Products Table */}
        {loading ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-brand-primary mx-auto mb-4" />
            <p className="text-gray-600">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              {searchTerm ? 'No products found matching your search' : 'No products yet'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Slug
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Featured
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {product.image && (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-10 w-10 rounded object-cover mr-3"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          )}
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {product.name}
                            </div>
                            <div className="text-sm text-gray-500 truncate max-w-xs">
                              {product.description?.substring(0, 50)}
                              {product.description?.length > 50 ? '...' : ''}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 font-mono">{product.slug}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            product.isActive
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {product.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {product.isFeatured ? (
                          <CheckCircle2 className="h-5 w-5 text-brand-accent" />
                        ) : (
                          <span className="text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="text-brand-primary hover:text-[#007aa3] transition-colors"
                            title="Edit"
                          >
                            <Edit className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(product)}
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
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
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
                      Product Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.name ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter product name"
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Slug <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.slug}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, slug: e.target.value.toLowerCase() }))
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary font-mono text-sm ${
                        formErrors.slug ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="product-slug"
                    />
                    {formErrors.slug && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.slug}</p>
                    )}
                    <p className="mt-1 text-xs text-gray-500">
                      Auto-generated from name. Only lowercase letters, numbers, and hyphens.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, description: e.target.value }))
                      }
                      rows={4}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.description ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter product description"
                    />
                    {formErrors.description && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.description}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Image URL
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
                </div>

                {/* Array Fields - Benefits */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">Benefits</h3>
                  {arrayFields.benefits.map((benefit, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={benefit}
                        onChange={(e) => updateArrayField('benefits', index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        placeholder="Enter benefit"
                      />
                      {arrayFields.benefits.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeArrayFieldItem('benefits', index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addArrayFieldItem('benefits')}
                    className="text-sm text-brand-primary hover:text-[#007aa3]"
                  >
                    + Add Benefit
                  </button>
                </div>

                {/* Array Fields - Usage */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">Usage</h3>
                  {arrayFields.usage.map((usage, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={usage}
                        onChange={(e) => updateArrayField('usage', index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        placeholder="Enter usage instruction"
                      />
                      {arrayFields.usage.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeArrayFieldItem('usage', index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addArrayFieldItem('usage')}
                    className="text-sm text-brand-primary hover:text-[#007aa3]"
                  >
                    + Add Usage
                  </button>
                </div>

                {/* Array Fields - Nutrition */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">Nutrition Facts</h3>
                  {arrayFields.nutrition.map((nutrient, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={nutrient.label}
                        onChange={(e) =>
                          updateArrayField('nutrition', index, { label: e.target.value })
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        placeholder="Label (e.g., Calories)"
                      />
                      <input
                        type="text"
                        value={nutrient.value}
                        onChange={(e) =>
                          updateArrayField('nutrition', index, { value: e.target.value })
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        placeholder="Value (e.g., 120)"
                      />
                      {arrayFields.nutrition.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeArrayFieldItem('nutrition', index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addArrayFieldItem('nutrition')}
                    className="text-sm text-brand-primary hover:text-[#007aa3]"
                  >
                    + Add Nutrition Fact
                  </button>
                </div>

                {/* Array Fields - Pack Sizes */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">Pack Sizes</h3>
                  {arrayFields.packSizes.map((pack, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={pack.size}
                        onChange={(e) =>
                          updateArrayField('packSizes', index, { size: e.target.value })
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        placeholder="Size (e.g., 500ml)"
                      />
                      <input
                        type="text"
                        value={pack.price}
                        onChange={(e) =>
                          updateArrayField('packSizes', index, { price: e.target.value })
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        placeholder="Price (e.g., $10.99)"
                      />
                      {arrayFields.packSizes.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeArrayFieldItem('packSizes', index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addArrayFieldItem('packSizes')}
                    className="text-sm text-brand-primary hover:text-[#007aa3]"
                  >
                    + Add Pack Size
                  </button>
                </div>

                {/* Settings */}
                <div className="space-y-4 border-t border-gray-200 pt-4">
                  <h3 className="text-lg font-medium text-gray-900">Settings</h3>

                  <div className="flex items-center gap-6">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.isFeatured}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }))
                        }
                        className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Featured Product</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.isActive}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, isActive: e.target.checked }))
                        }
                        className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Active</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Sort Order
                    </label>
                    <input
                      type="number"
                      value={formData.sortOrder}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          sortOrder: parseInt(e.target.value) || 0,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      placeholder="0"
                    />
                  </div>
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
                        {editingProduct ? 'Update Product' : 'Create Product'}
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
                  <h3 className="text-lg font-medium text-gray-900">Delete Product</h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Are you sure you want to delete <strong>{deleteConfirm.name}</strong>? This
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
