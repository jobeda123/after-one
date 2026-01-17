'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchContent, updateContent, clearCurrentContent } from '@/store/contentSlice';
import toast from 'react-hot-toast';

export default function ContentDetailPage() {
  const router = useRouter();
  const params = useParams();
  const dispatch = useAppDispatch();
  const { currentContent, loading } = useAppSelector((state) => state.content);

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: '',
    content: '',
  });

  useEffect(() => {
    const id = params?.id as string;
    if (id) {
      dispatch(fetchContent(id));
    }

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [params, dispatch]);

  useEffect(() => {
    if (currentContent) {
      setEditData({
        title: currentContent.title,
        content: currentContent.content,
      });
    }
  }, [currentContent]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!currentContent) return;

    try {
      await dispatch(
        updateContent({
          id: currentContent._id,
          data: editData,
        })
      ).unwrap();
      toast.success('Content updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error('Failed to update content');
    }
  };

  const handleCancel = () => {
    if (currentContent) {
      setEditData({
        title: currentContent.title,
        content: currentContent.content,
      });
    }
    setIsEditing(false);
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

  if (loading || !currentContent) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <button
            onClick={() => router.push('/dashboard')}
            className="text-primary-600 hover:text-primary-700 mb-2 flex items-center gap-1"
          >
            ← Back to Dashboard
          </button>
          <div className="flex items-center gap-2 mb-2">
            <span className={getStatusBadgeClass(currentContent.status)}>
              {currentContent.status}
            </span>
            <span className="badge bg-gray-100 text-gray-700">
              {getContentTypeLabel(currentContent.contentType)}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          {!isEditing ? (
            <button onClick={handleEdit} className="btn btn-primary">
              Edit
            </button>
          ) : (
            <>
              <button onClick={handleCancel} className="btn btn-secondary">
                Cancel
              </button>
              <button onClick={handleSave} className="btn btn-primary">
                Save
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content Card */}
      <div className="card">
        <div className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            {isEditing ? (
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                className="input"
              />
            ) : (
              <h1 className="text-3xl font-bold text-gray-900">
                {currentContent.title}
              </h1>
            )}
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm text-gray-600">Created At</p>
              <p className="text-sm font-medium text-gray-900">
                {new Date(currentContent.createdAt).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Last Updated</p>
              <p className="text-sm font-medium text-gray-900">
                {new Date(currentContent.updatedAt).toLocaleString()}
              </p>
            </div>
            {currentContent.jobId && (
              <div className="col-span-2">
                <p className="text-sm text-gray-600">Job ID</p>
                <p className="text-xs font-mono text-gray-700">
                  {currentContent.jobId}
                </p>
              </div>
            )}
          </div>

          {/* Prompt */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Original Prompt
            </label>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-gray-800">{currentContent.prompt}</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Generated Content
            </label>
            {currentContent.status === 'pending' || currentContent.status === 'processing' ? (
              <div className="p-8 bg-yellow-50 rounded-lg border border-yellow-200 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-600 mx-auto mb-4"></div>
                <p className="text-yellow-800 font-medium">
                  Content is being generated...
                </p>
                <p className="text-yellow-600 text-sm mt-1">
                  This usually takes about 60 seconds
                </p>
              </div>
            ) : currentContent.status === 'failed' ? (
              <div className="p-8 bg-red-50 rounded-lg border border-red-200 text-center">
                <p className="text-red-800 font-medium">
                  Content generation failed
                </p>
                {currentContent.error && (
                  <p className="text-red-600 text-sm mt-1">
                    {currentContent.error}
                  </p>
                )}
              </div>
            ) : isEditing ? (
              <textarea
                value={editData.content}
                onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                className="input min-h-96 font-mono text-sm"
              />
            ) : (
              <div className="p-6 bg-white rounded-lg border border-gray-300">
                <pre className="whitespace-pre-wrap font-sans text-gray-800">
                  {currentContent.content}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
