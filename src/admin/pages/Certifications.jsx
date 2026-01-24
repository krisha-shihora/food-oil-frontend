import { useState, useEffect } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  Save,
  AlertCircle,
  Award,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import {
  getAdminCertifications,
  createCertification,
  updateCertification,
  deleteCertification,
} from '../../services/certification.api';

/**
 * Certifications - Certification management page
 * Handles listing, creating, editing, and deleting certifications
 */
export const Certifications = () => {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCertification, setEditingCertification] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '',
    iconType: 'emoji',
    image: '',
    certificateNumber: '',
    issuedBy: '',
    issuedDate: '',
    expiryDate: '',
    isActive: true,
    sortOrder: 0,
  });

  const [formErrors, setFormErrors] = useState({});

  /**
   * Fetch certifications
   */
  const fetchCertifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getAdminCertifications();
      setCertifications(result.certifications || []);
    } catch (err) {
      console.error('Fetch certifications error:', err);
      setError(err.message || 'Failed to load certifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertifications();
  }, []);

  /**
   * Filter certifications by search term
   */
  const filteredCertifications = certifications.filter(
    (cert) =>
      cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (cert.issuedBy && cert.issuedBy.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  /**
   * Open add modal
   */
  const handleAdd = () => {
    setEditingCertification(null);
    setFormData({
      name: '',
      description: '',
      icon: '',
      iconType: 'emoji',
      image: '',
      certificateNumber: '',
      issuedBy: '',
      issuedDate: '',
      expiryDate: '',
      isActive: true,
      sortOrder: 0,
    });
    setFormErrors({});
    setShowModal(true);
  };

  /**
   * Open edit modal
   */
  const handleEdit = (certification) => {
    setEditingCertification(certification);
    setFormData({
      name: certification.name || '',
      description: certification.description || '',
      icon: certification.icon || '',
      iconType: certification.iconType || 'emoji',
      image: certification.image || '',
      certificateNumber: certification.certificateNumber || '',
      issuedBy: certification.issuedBy || '',
      issuedDate: certification.issuedDate
        ? new Date(certification.issuedDate).toISOString().split('T')[0]
        : '',
      expiryDate: certification.expiryDate
        ? new Date(certification.expiryDate).toISOString().split('T')[0]
        : '',
      isActive: certification.isActive !== undefined ? certification.isActive : true,
      sortOrder: certification.sortOrder || 0,
    });
    setFormErrors({});
    setShowModal(true);
  };

  /**
   * Toggle active status
   */
  const handleToggleActive = async (certification) => {
    try {
      await updateCertification(certification.id, {
        isActive: !certification.isActive,
      });
      await fetchCertifications();
    } catch (err) {
      console.error('Toggle active error:', err);
      setError(err.message || 'Failed to update certification');
    }
  };

  /**
   * Validate form
   */
  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Certification name is required';
    } else if (formData.name.length > 200) {
      errors.name = 'Name must be 200 characters or less';
    }

    if (!formData.description.trim()) {
      errors.description = 'Description is required';
    }

    if (formData.icon && formData.icon.length > 50) {
      errors.icon = 'Icon must be 50 characters or less';
    }

    if (formData.image && formData.image.length > 500) {
      errors.image = 'Image URL must be 500 characters or less';
    }

    if (formData.certificateNumber && formData.certificateNumber.length > 100) {
      errors.certificateNumber = 'Certificate number must be 100 characters or less';
    }

    if (formData.issuedBy && formData.issuedBy.length > 200) {
      errors.issuedBy = 'Issued by must be 200 characters or less';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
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
      const certificationData = {
        ...formData,
        sortOrder: parseInt(formData.sortOrder) || 0,
        issuedDate: formData.issuedDate || null,
        expiryDate: formData.expiryDate || null,
      };

      if (editingCertification) {
        await updateCertification(editingCertification.id, certificationData);
      } else {
        await createCertification(certificationData);
      }

      await fetchCertifications();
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
        setFormErrors({ submit: err.message || 'Failed to save certification' });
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
      await deleteCertification(deleteConfirm.id);
      await fetchCertifications();
      setDeleteConfirm(null);
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.message || 'Failed to delete certification');
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Format date for display
   */
  const formatDate = (dateString) => {
    if (!dateString) return '—';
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
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Certifications</h1>
            <p className="text-gray-600 mt-1">Manage quality certifications and badges</p>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center px-4 py-2 bg-brand-primary text-white rounded-lg hover:bg-[#007aa3] transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Certification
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
              placeholder="Search certifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Certifications Table */}
        {loading ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-brand-primary mx-auto mb-4" />
            <p className="text-gray-600">Loading certifications...</p>
          </div>
        ) : filteredCertifications.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">
              {searchTerm ? 'No certifications found matching your search' : 'No certifications yet'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Certification
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Issued By
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Dates
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCertifications.map((cert) => (
                    <tr key={cert.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-start">
                          {cert.image && (
                            <img
                              src={cert.image}
                              alt={cert.name}
                              className="h-12 w-12 rounded object-cover mr-3 flex-shrink-0"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          )}
                          {!cert.image && cert.icon && (
                            <div className="h-12 w-12 rounded bg-gray-100 flex items-center justify-center mr-3 flex-shrink-0 text-2xl">
                              {cert.icon}
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900">{cert.name}</div>
                            <div className="text-sm text-gray-500 line-clamp-2">
                              {cert.description}
                            </div>
                            {cert.certificateNumber && (
                              <div className="text-xs text-gray-400 mt-1">
                                Cert #: {cert.certificateNumber}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {cert.issuedBy || '—'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div>Issued: {formatDate(cert.issuedDate)}</div>
                        {cert.expiryDate && (
                          <div className="text-xs text-gray-400">
                            Expires: {formatDate(cert.expiryDate)}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleActive(cert)}
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors ${
                            cert.isActive
                              ? 'bg-green-100 text-green-800 hover:bg-green-200'
                              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                          }`}
                        >
                          {cert.isActive ? (
                            <>
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                              Active
                            </>
                          ) : (
                            'Inactive'
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(cert)}
                            className="text-brand-primary hover:text-[#007aa3] transition-colors"
                            title="Edit"
                          >
                            <Edit className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(cert)}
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
            <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingCertification ? 'Edit Certification' : 'Add New Certification'}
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
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.name ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Certification name"
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                    )}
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
                      placeholder="Certification description"
                    />
                    {formErrors.description && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.description}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Icon Type
                      </label>
                      <select
                        value={formData.iconType}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, iconType: e.target.value }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      >
                        <option value="emoji">Emoji</option>
                        <option value="icon">Icon</option>
                        <option value="image">Image</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Icon {formData.iconType === 'emoji' && '(Emoji)'}
                      </label>
                      <input
                        type="text"
                        value={formData.icon}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, icon: e.target.value }))
                        }
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                          formErrors.icon ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder={formData.iconType === 'emoji' ? '🏆' : 'Icon name or URL'}
                        maxLength={50}
                      />
                      {formErrors.icon && (
                        <p className="mt-1 text-sm text-red-600">{formErrors.icon}</p>
                      )}
                    </div>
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
                      placeholder="https://example.com/certificate.jpg"
                    />
                    {formErrors.image && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.image}</p>
                    )}
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="space-y-4 border-t border-gray-200 pt-4">
                  <h3 className="text-lg font-medium text-gray-900">Certificate Details</h3>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Certificate Number
                    </label>
                    <input
                      type="text"
                      value={formData.certificateNumber}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, certificateNumber: e.target.value }))
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.certificateNumber ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Certificate or license number"
                      maxLength={100}
                    />
                    {formErrors.certificateNumber && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.certificateNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Issued By
                    </label>
                    <input
                      type="text"
                      value={formData.issuedBy}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, issuedBy: e.target.value }))
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                        formErrors.issuedBy ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Organization name"
                      maxLength={200}
                    />
                    {formErrors.issuedBy && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.issuedBy}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Issued Date
                      </label>
                      <input
                        type="date"
                        value={formData.issuedDate}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, issuedDate: e.target.value }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="date"
                        value={formData.expiryDate}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, expiryDate: e.target.value }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      />
                    </div>
                  </div>
                </div>

                {/* Settings */}
                <div className="space-y-4 border-t border-gray-200 pt-4">
                  <h3 className="text-lg font-medium text-gray-900">Settings</h3>

                  <div className="flex items-center gap-6">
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
                        {editingCertification ? 'Update Certification' : 'Create Certification'}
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
                  <h3 className="text-lg font-medium text-gray-900">Delete Certification</h3>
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
