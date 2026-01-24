import { useState, useEffect } from 'react';
import {
  Search,
  X,
  AlertCircle,
  Mail,
  Building2,
  Loader2,
  Calendar,
  Filter,
  CheckCircle2,
  Eye,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  getAllBulkInquiries,
  getAllContactInquiries,
  updateBulkInquiry,
  updateContactInquiry,
} from '../../services/inquiry.api';

/**
 * Inquiries - Inquiry management page
 * Handles viewing and managing bulk and contact inquiries
 */
export const Inquiries = () => {
  const [activeTab, setActiveTab] = useState('bulk'); // 'bulk' or 'contact'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Bulk inquiries state
  const [bulkInquiries, setBulkInquiries] = useState([]);
  const [bulkPagination, setBulkPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  // Contact inquiries state
  const [contactInquiries, setContactInquiries] = useState([]);
  const [contactPagination, setContactPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  // Filters
  const [filters, setFilters] = useState({
    status: '',
    search: '',
    dateFrom: '',
    dateTo: '',
  });

  const [showFilters, setShowFilters] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [updating, setUpdating] = useState(false);

  // Status options
  const bulkStatusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'quoted', label: 'Quoted' },
    { value: 'converted', label: 'Converted' },
    { value: 'rejected', label: 'Rejected' },
  ];

  const contactStatusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'new', label: 'New' },
    { value: 'read', label: 'Read' },
    { value: 'replied', label: 'Replied' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'archived', label: 'Archived' },
  ];

  /**
   * Fetch bulk inquiries
   */
  const fetchBulkInquiries = async (page = 1) => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: bulkPagination.limit,
        ...(filters.status && { status: filters.status }),
        ...(filters.search && { search: filters.search }),
      };

      const result = await getAllBulkInquiries(params);
      setBulkInquiries(result.inquiries || []);
      setBulkPagination((prev) => ({
        ...prev,
        page,
        total: result.pagination?.total || 0,
        totalPages: result.pagination?.totalPages || 0,
      }));
    } catch (err) {
      console.error('Fetch bulk inquiries error:', err);
      setError(err.message || 'Failed to load bulk inquiries');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch contact inquiries
   */
  const fetchContactInquiries = async (page = 1) => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: contactPagination.limit,
        ...(filters.status && { status: filters.status }),
        ...(filters.search && { search: filters.search }),
      };

      const result = await getAllContactInquiries(params);
      setContactInquiries(result.inquiries || []);
      setContactPagination((prev) => ({
        ...prev,
        page,
        total: result.pagination?.total || 0,
        totalPages: result.pagination?.totalPages || 0,
      }));
    } catch (err) {
      console.error('Fetch contact inquiries error:', err);
      setError(err.message || 'Failed to load contact inquiries');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch inquiries based on active tab
   */
  useEffect(() => {
    if (activeTab === 'bulk') {
      fetchBulkInquiries(bulkPagination.page);
    } else {
      fetchContactInquiries(contactPagination.page);
    }
  }, [activeTab, filters]);

  /**
   * Handle status update
   */
  const handleStatusUpdate = async (inquiry, newStatus) => {
    try {
      setUpdating(true);
      if (activeTab === 'bulk') {
        await updateBulkInquiry(inquiry.id, { status: newStatus });
        await fetchBulkInquiries(bulkPagination.page);
      } else {
        await updateContactInquiry(inquiry.id, { status: newStatus });
        await fetchContactInquiries(contactPagination.page);
      }
      setSelectedInquiry(null);
    } catch (err) {
      console.error('Update status error:', err);
      setError(err.message || 'Failed to update inquiry status');
    } finally {
      setUpdating(false);
    }
  };

  /**
   * Mark as resolved
   */
  const handleMarkResolved = async (inquiry) => {
    const resolvedStatus = activeTab === 'bulk' ? 'converted' : 'resolved';
    await handleStatusUpdate(inquiry, resolvedStatus);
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
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  /**
   * Get status badge color
   */
  const getStatusColor = (status, type) => {
    if (type === 'bulk') {
      switch (status) {
        case 'pending':
          return 'bg-yellow-100 text-yellow-800';
        case 'contacted':
          return 'bg-blue-100 text-blue-800';
        case 'quoted':
          return 'bg-purple-100 text-purple-800';
        case 'converted':
          return 'bg-green-100 text-green-800';
        case 'rejected':
          return 'bg-red-100 text-red-800';
        default:
          return 'bg-gray-100 text-gray-800';
      }
    } else {
      switch (status) {
        case 'new':
          return 'bg-yellow-100 text-yellow-800';
        case 'read':
          return 'bg-blue-100 text-blue-800';
        case 'replied':
          return 'bg-purple-100 text-purple-800';
        case 'resolved':
          return 'bg-green-100 text-green-800';
        case 'archived':
          return 'bg-gray-100 text-gray-800';
        default:
          return 'bg-gray-100 text-gray-800';
      }
    }
  };

  /**
   * Get current inquiries and pagination
   */
  const currentInquiries = activeTab === 'bulk' ? bulkInquiries : contactInquiries;
  const currentPagination = activeTab === 'bulk' ? bulkPagination : contactPagination;
  const statusOptions = activeTab === 'bulk' ? bulkStatusOptions : contactStatusOptions;

  return (
    <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Inquiries</h1>
          <p className="text-gray-600 mt-1">Manage bulk and contact inquiries</p>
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

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => {
                setActiveTab('bulk');
                setFilters({ ...filters, status: '' });
              }}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'bulk'
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Building2 className="h-5 w-5 inline mr-2" />
              Bulk Inquiries ({bulkPagination.total})
            </button>
            <button
              onClick={() => {
                setActiveTab('contact');
                setFilters({ ...filters, status: '' });
              }}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'contact'
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Mail className="h-5 w-5 inline mr-2" />
              Contact Inquiries ({contactPagination.total})
            </button>
          </nav>
        </div>

        {/* Filters */}
        <div className="mb-6 bg-white rounded-lg shadow-md border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={`Search ${activeTab === 'bulk' ? 'company, contact, or email' : 'name, email, or subject'}...`}
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="h-4 w-4 mr-2" />
                Date Filter
              </button>
            </div>
          </div>

          {/* Date Range Filter */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Date
                </label>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To Date
                </label>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setFilters({ ...filters, dateFrom: '', dateTo: '' });
                    setShowFilters(false);
                  }}
                  className="w-full px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Clear Dates
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Inquiries Table */}
        {loading ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-brand-primary mx-auto mb-4" />
            <p className="text-gray-600">Loading inquiries...</p>
          </div>
        ) : currentInquiries.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            {activeTab === 'bulk' ? (
              <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            ) : (
              <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            )}
            <p className="text-gray-600">No inquiries found</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {activeTab === 'bulk' ? (
                      <>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Company
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Contact
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Industry
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </>
                    ) : (
                      <>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Contact
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Subject
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentInquiries.map((inquiry) => (
                    <tr key={inquiry.id} className="hover:bg-gray-50">
                      {activeTab === 'bulk' ? (
                        <>
                          <td className="px-6 py-4">
                            <div className="text-sm font-medium text-gray-900">
                              {inquiry.companyName}
                            </div>
                            <div className="text-sm text-gray-500">{inquiry.email}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{inquiry.contactName}</div>
                            <div className="text-sm text-gray-500">{inquiry.phone}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {inquiry.industry}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(inquiry.createdAt)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                                inquiry.status,
                                'bulk'
                              )}`}
                            >
                              {inquiry.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => setSelectedInquiry(inquiry)}
                                className="text-brand-primary hover:text-[#007aa3] transition-colors"
                                title="View Details"
                              >
                                <Eye className="h-5 w-5" />
                              </button>
                              {inquiry.status !== 'converted' && inquiry.status !== 'rejected' && (
                                <button
                                  onClick={() => handleMarkResolved(inquiry)}
                                  disabled={updating}
                                  className="text-green-600 hover:text-green-800 transition-colors disabled:opacity-50"
                                  title="Mark as Resolved"
                                >
                                  <CheckCircle2 className="h-5 w-5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="px-6 py-4">
                            <div className="text-sm font-medium text-gray-900">
                              {inquiry.firstName} {inquiry.lastName}
                            </div>
                            <div className="text-sm text-gray-500">{inquiry.email}</div>
                            {inquiry.phone && (
                              <div className="text-sm text-gray-500">{inquiry.phone}</div>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">{inquiry.subject}</div>
                            <div className="text-sm text-gray-500 line-clamp-1">
                              {inquiry.message}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(inquiry.createdAt)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                                inquiry.status,
                                'contact'
                              )}`}
                            >
                              {inquiry.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => setSelectedInquiry(inquiry)}
                                className="text-brand-primary hover:text-[#007aa3] transition-colors"
                                title="View Details"
                              >
                                <Eye className="h-5 w-5" />
                              </button>
                              {inquiry.status !== 'resolved' && inquiry.status !== 'archived' && (
                                <button
                                  onClick={() => handleMarkResolved(inquiry)}
                                  disabled={updating}
                                  className="text-green-600 hover:text-green-800 transition-colors disabled:opacity-50"
                                  title="Mark as Resolved"
                                >
                                  <CheckCircle2 className="h-5 w-5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {currentPagination.totalPages > 1 && (
              <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                <div className="flex-1 flex justify-between sm:hidden">
                  <button
                    onClick={() => {
                      if (activeTab === 'bulk') {
                        fetchBulkInquiries(currentPagination.page - 1);
                      } else {
                        fetchContactInquiries(currentPagination.page - 1);
                      }
                    }}
                    disabled={currentPagination.page === 1}
                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => {
                      if (activeTab === 'bulk') {
                        fetchBulkInquiries(currentPagination.page + 1);
                      } else {
                        fetchContactInquiries(currentPagination.page + 1);
                      }
                    }}
                    disabled={currentPagination.page === currentPagination.totalPages}
                    className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-700">
                      Showing{' '}
                      <span className="font-medium">
                        {(currentPagination.page - 1) * currentPagination.limit + 1}
                      </span>{' '}
                      to{' '}
                      <span className="font-medium">
                        {Math.min(
                          currentPagination.page * currentPagination.limit,
                          currentPagination.total
                        )}
                      </span>{' '}
                      of <span className="font-medium">{currentPagination.total}</span> results
                    </p>
                  </div>
                  <div>
                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                      <button
                        onClick={() => {
                          if (activeTab === 'bulk') {
                            fetchBulkInquiries(currentPagination.page - 1);
                          } else {
                            fetchContactInquiries(currentPagination.page - 1);
                          }
                        }}
                        disabled={currentPagination.page === 1}
                        className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                        Page {currentPagination.page} of {currentPagination.totalPages}
                      </span>
                      <button
                        onClick={() => {
                          if (activeTab === 'bulk') {
                            fetchBulkInquiries(currentPagination.page + 1);
                          } else {
                            fetchContactInquiries(currentPagination.page + 1);
                          }
                        }}
                        disabled={currentPagination.page === currentPagination.totalPages}
                        className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Details Modal */}
        {selectedInquiry && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-semibold text-gray-900">
                  {activeTab === 'bulk' ? 'Bulk Inquiry Details' : 'Contact Inquiry Details'}
                </h2>
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {activeTab === 'bulk' ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Company Name
                        </label>
                        <p className="text-sm text-gray-900">{selectedInquiry.companyName}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Industry
                        </label>
                        <p className="text-sm text-gray-900">{selectedInquiry.industry}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Contact Name
                        </label>
                        <p className="text-sm text-gray-900">{selectedInquiry.contactName}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <p className="text-sm text-gray-900">{selectedInquiry.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <p className="text-sm text-gray-900">{selectedInquiry.phone}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Country
                        </label>
                        <p className="text-sm text-gray-900">{selectedInquiry.country}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Estimated Quantity
                        </label>
                        <p className="text-sm text-gray-900">
                          {selectedInquiry.estimatedQuantity || '—'}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                            selectedInquiry.status,
                            'bulk'
                          )}`}
                        >
                          {selectedInquiry.status}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Products Interest
                      </label>
                      <p className="text-sm text-gray-900 whitespace-pre-wrap">
                        {selectedInquiry.productsInterest}
                      </p>
                    </div>
                    {selectedInquiry.additionalRequirements && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Additional Requirements
                        </label>
                        <p className="text-sm text-gray-900 whitespace-pre-wrap">
                          {selectedInquiry.additionalRequirements}
                        </p>
                      </div>
                    )}
                    {selectedInquiry.notes && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Internal Notes
                        </label>
                        <p className="text-sm text-gray-900 whitespace-pre-wrap">
                          {selectedInquiry.notes}
                        </p>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                      <div>
                        <span className="font-medium">Submitted:</span>{' '}
                        {formatDate(selectedInquiry.createdAt)}
                      </div>
                      {selectedInquiry.contactedAt && (
                        <div>
                          <span className="font-medium">Contacted:</span>{' '}
                          {formatDate(selectedInquiry.contactedAt)}
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <p className="text-sm text-gray-900">
                          {selectedInquiry.firstName} {selectedInquiry.lastName}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <p className="text-sm text-gray-900">{selectedInquiry.email}</p>
                      </div>
                      {selectedInquiry.phone && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Phone
                          </label>
                          <p className="text-sm text-gray-900">{selectedInquiry.phone}</p>
                        </div>
                      )}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                            selectedInquiry.status,
                            'contact'
                          )}`}
                        >
                          {selectedInquiry.status}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                      <p className="text-sm text-gray-900">{selectedInquiry.subject}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                      <p className="text-sm text-gray-900 whitespace-pre-wrap">
                        {selectedInquiry.message}
                      </p>
                    </div>
                    {selectedInquiry.notes && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Internal Notes
                        </label>
                        <p className="text-sm text-gray-900 whitespace-pre-wrap">
                          {selectedInquiry.notes}
                        </p>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                      <div>
                        <span className="font-medium">Submitted:</span>{' '}
                        {formatDate(selectedInquiry.createdAt)}
                      </div>
                      {selectedInquiry.repliedAt && (
                        <div>
                          <span className="font-medium">Replied:</span>{' '}
                          {formatDate(selectedInquiry.repliedAt)}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* Status Update */}
                <div className="border-t border-gray-200 pt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Update Status
                  </label>
                  <div className="flex items-center gap-2">
                    <select
                      value={selectedInquiry.status}
                      onChange={(e) => handleStatusUpdate(selectedInquiry, e.target.value)}
                      disabled={updating}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary disabled:opacity-50"
                    >
                      {statusOptions
                        .filter((opt) => opt.value !== '')
                        .map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                    </select>
                    {updating && (
                      <Loader2 className="h-5 w-5 animate-spin text-brand-primary" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
  );
};
