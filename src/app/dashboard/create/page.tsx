'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { generateContent, checkJobStatus, updateContentStatus } from '@/store/contentSlice';
import { initSocket, getSocket } from '@/lib/socket';
import toast from 'react-hot-toast';

export default function CreateContentPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.content);
  const { user } = useAppSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    title: '',
    prompt: '',
    contentType: 'blog' as 'blog' | 'product' | 'social' | 'other',
  });

  const [generatingJobId, setGeneratingJobId] = useState<string | null>(null);
  const [pollingInterval, setPollingInterval] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Initialize socket connection
    if (user) {
      const socket = initSocket(user.id);

      socket.on(`content:${user.id}`, (data: any) => {
        console.log('Socket update received:', data);

        if (data.type === 'status') {
          toast.info(data.message);
          dispatch(updateContentStatus({
            contentId: data.contentId,
            status: data.status,
          }));
        } else if (data.type === 'completed') {
          toast.success(data.message);
          dispatch(updateContentStatus({
            contentId: data.contentId,
            status: data.status,
            content: data.content,
          }));
          setGeneratingJobId(null);
          if (pollingInterval) {
            clearInterval(pollingInterval);
            setPollingInterval(null);
          }
          // Redirect to content page after 2 seconds
          setTimeout(() => {
            router.push(`/dashboard/content/${data.contentId}`);
          }, 2000);
        } else if (data.type === 'error') {
          toast.error(data.message);
          dispatch(updateContentStatus({
            contentId: data.contentId,
            status: data.status,
          }));
          setGeneratingJobId(null);
          if (pollingInterval) {
            clearInterval(pollingInterval);
            setPollingInterval(null);
          }
        }
      });
    }

    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [user, dispatch, pollingInterval, router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const startPolling = (jobId: string) => {
    const interval = setInterval(async () => {
      try {
        const result = await dispatch(checkJobStatus(jobId)).unwrap();
        console.log('Polling status:', result);

        if (result.status === 'completed') {
          toast.success('Content generated successfully!');
          clearInterval(interval);
          setGeneratingJobId(null);
          router.push(`/dashboard/content/${result.contentId}`);
        } else if (result.status === 'failed') {
          toast.error('Content generation failed');
          clearInterval(interval);
          setGeneratingJobId(null);
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
    }, 3000); // Poll every 3 seconds

    setPollingInterval(interval);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.prompt || !formData.contentType) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const result = await dispatch(generateContent(formData)).unwrap();
      
      toast.success('Content generation request queued! Please wait 60 seconds...');
      setGeneratingJobId(result.jobId);

      // Start polling for job status
      startPolling(result.jobId);
    } catch (error: any) {
      toast.error(error || 'Failed to generate content');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Create Content</h1>
        <p className="text-gray-600 mt-1">
          Use AI to generate amazing content in seconds
        </p>
      </div>

      {/* Form */}
      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Content Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input"
              placeholder="Enter a descriptive title"
              required
              disabled={generatingJobId !== null}
            />
          </div>

          <div>
            <label htmlFor="contentType" className="block text-sm font-medium text-gray-700 mb-1">
              Content Type
            </label>
            <select
              id="contentType"
              name="contentType"
              value={formData.contentType}
              onChange={handleChange}
              className="input"
              required
              disabled={generatingJobId !== null}
            >
              <option value="blog">Blog Post Outline</option>
              <option value="product">Product Description</option>
              <option value="social">Social Media Caption</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-1">
              Prompt / Topic
            </label>
            <textarea
              id="prompt"
              name="prompt"
              value={formData.prompt}
              onChange={handleChange}
              className="input min-h-32"
              placeholder="Describe what you want to generate..."
              required
              disabled={generatingJobId !== null}
            />
            <p className="text-xs text-gray-500 mt-1">
              Be specific and detailed for better results
            </p>
          </div>

          {generatingJobId ? (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                <div>
                  <p className="text-sm font-medium text-blue-900">
                    Content generation in progress...
                  </p>
                  <p className="text-xs text-blue-700">
                    Job ID: {generatingJobId}
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    ⏳ Your content will be ready in approximately 60 seconds. 
                    You can wait here or check back in the dashboard.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Queueing...
                </span>
              ) : (
                '✨ Generate Content'
              )}
            </button>
          )}
        </form>
      </div>

      {/* Info Card */}
      <div className="card bg-gradient-to-r from-primary-50 to-blue-50">
        <h3 className="font-semibold text-gray-900 mb-2">How it works:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
          <li>Fill in the form with your content details</li>
          <li>Click "Generate Content" to queue your request</li>
          <li>Wait for 60 seconds (1-minute delay as required)</li>
          <li>The AI worker will process your request and generate content</li>
          <li>You'll receive real-time updates via WebSocket or can poll for status</li>
          <li>Once complete, view and edit your generated content</li>
        </ol>
      </div>
    </div>
  );
}
