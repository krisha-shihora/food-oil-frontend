import { useState, useEffect } from 'react';
import { Package, FileText, MessageSquare, Clock, AlertCircle, RefreshCw } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { getProductCount } from '../../services/product.api';
import { getBlogCount } from '../../services/blog.api';
import { getPendingInquiriesCount, getRecentInquiries } from '../../services/inquiry.api';

/**
 * Dashboard - Admin dashboard page
 * Displays statistics and recent activity
 */
export const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    blogs: 0,
    pendingInquiries: 0,
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  /**
   * Fetch dashboard data
   */
  const fetchDashboardData = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      // Fetch all stats in parallel
      const [productsCount, blogsCount, pendingCount, recent] = await Promise.all([
        getProductCount(),
        getBlogCount(),
        getPendingInquiriesCount(),
        getRecentInquiries(5),
      ]);

      setStats({
        products: productsCount,
        blogs: blogsCount,
        pendingInquiries: pendingCount,
      });
      setRecentInquiries(recent);
    } catch (err) {
      console.error('Dashboard data fetch error:', err);
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  /**
   * Format date for display
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) {
      return 'Just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
      });
    }
  };

  /**
   * Get inquiry title based on type
   */
  const getInquiryTitle = (inquiry) => {
    if (inquiry.type === 'bulk') {
      return inquiry.companyName || 'Bulk Inquiry';
    }
    return inquiry.subject || 'Contact Inquiry';
  };

  /**
   * Get inquiry description
   */
  const getInquiryDescription = (inquiry) => {
    if (inquiry.type === 'bulk') {
      return `${inquiry.contactName || 'Unknown'} • ${inquiry.industry || 'N/A'}`;
    }
    return inquiry.email || 'No email';
  };

  /**
   * Get status badge color
   */
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !stats.products && !stats.blogs) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6 text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Dashboard</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => fetchDashboardData()}
            className="px-4 py-2 bg-brand-primary text-white rounded-lg hover:bg-[#007aa3] transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back! Here's what's happening.</p>
          </div>
          <button
            onClick={() => fetchDashboardData(true)}
            disabled={refreshing}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`}
            />
            <span className="text-sm font-medium">Refresh</span>
          </button>
        </div>

        {/* Error banner (if partial error) */}
        {error && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-yellow-800">
                Some data may not be up to date. {error}
              </p>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
          <StatCard
            title="Total Products"
            value={stats.products}
            icon={Package}
            iconColor="bg-brand-primary"
            valueColor="text-brand-primary"
          />
          <StatCard
            title="Total Blogs"
            value={stats.blogs}
            icon={FileText}
            iconColor="bg-brand-accent"
            valueColor="text-brand-accent"
          />
          <StatCard
            title="Pending Inquiries"
            value={stats.pendingInquiries}
            icon={MessageSquare}
            iconColor="bg-yellow-500"
            valueColor="text-yellow-600"
          />
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-gray-600" />
              Recent Activity
            </h2>
          </div>
          <div className="p-6">
            {recentInquiries.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No recent inquiries</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentInquiries.map((inquiry) => (
                  <div
                    key={`${inquiry.type}-${inquiry.id}`}
                    className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center mb-1">
                        <h3 className="text-sm font-semibold text-gray-900 truncate">
                          {getInquiryTitle(inquiry)}
                        </h3>
                        <span
                          className={`ml-2 px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(
                            inquiry.status
                          )}`}
                        >
                          {inquiry.status || 'Pending'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {getInquiryDescription(inquiry)}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(inquiry.createdAt)}
                      </p>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {inquiry.type === 'bulk' ? 'Bulk' : 'Contact'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
  );
};
