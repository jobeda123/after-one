'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchContents, deleteContent } from '@/store/contentSlice';
import { Content } from '@/types';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { contents, loading, pagination } = useAppSelector((state) => state.content);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    loadContents();
  }, [filter]);

  const loadContents = () => {
    const params: any = { page: 1, limit: 20 };
    if (filter !== 'all') {
      params.status = filter;
    }
    dispatch(fetchContents(params));
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this content?')) {
      try {
        await dispatch(deleteContent(id)).unwrap();
        toast.success('Content deleted successfully');
      } catch (error: any) {
        toast.error('Failed to delete content');
      }
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'badge badge-pending';
      case 'processing':
        return 'badge badge-processing';
      case 'completed':
        return 'badge badge-completed';
      case 'failed':
        return 'badge badge-failed';
      default:
        return 'badge';
    }
  };

  const getContentTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      blog: 'Blog Post',
      product: 'Product Description',
      social: 'Social Media',
      other: 'Other',
    };
    return labels[type] || type;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your AI-generated content</p>
        </div>
        <button
          onClick={() => router.push('/dashboard/create')}
          className="btn btn-primary"
        >
          + Create New Content
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="text-sm text-gray-600">Total Content</div>
          <div className="text-3xl font-bold text-gray-900 mt-2">
            {pagination.total}
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600">Completed</div>
          <div className="text-3xl font-bold text-green-600 mt-2">
            {contents.filter((c) => c.status === 'completed').length}
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600">Processing</div>
          <div className="text-3xl font-bold text-blue-600 mt-2">
            {contents.filter((c) => c.status === 'processing' || c.status === 'pending').length}
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600">Failed</div>
          <div className="text-3xl font-bold text-red-600 mt-2">
            {contents.filter((c) => c.status === 'failed').length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'completed'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Completed
          </button>
          <button
            onClick={() => setFilter('processing')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'processing'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Processing
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'pending'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter('failed')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'failed'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Failed
          </button>
        </div>
      </div>

      {/* Content List */}
      <div className="card">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : contents.length === 0 ? (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No content</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by creating your first AI-generated content.
            </p>
            <div className="mt-6">
              <button
                onClick={() => router.push('/dashboard/create')}
                className="btn btn-primary"
              >
                + Create Content
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {contents.map((content) => (
              <div
                key={content._id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {content.title}
                      </h3>
                      <span className={getStatusBadgeClass(content.status)}>
                        {content.status}
                      </span>
                      <span className="badge bg-gray-100 text-gray-700">
                        {getContentTypeLabel(content.contentType)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Prompt:</strong> {content.prompt}
                    </p>
                    <p className="text-xs text-gray-500">
                      Created: {new Date(content.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => router.push(`/dashboard/content/${content._id}`)}
                      className="px-3 py-1 text-sm bg-primary-600 text-white rounded hover:bg-primary-700"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(content._id)}
                      className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
