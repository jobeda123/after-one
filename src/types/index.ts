export interface User {
  id: string;
  _id?: string; // MongoDB _id field
  name: string;
  email: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface Content {
  _id: string;
  userId: string;
  title: string;
  content: string;
  contentType: 'blog' | 'product' | 'social' | 'other';
  prompt: string;
  jobId?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContentState {
  contents: Content[];
  currentContent: Content | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface GenerateContentRequest {
  prompt: string;
  contentType: 'blog' | 'product' | 'social' | 'other';
  title: string;
}

export interface JobStatus {
  jobId: string;
  contentId: string;
  status: string;
  jobStatus: string;
  progress: number;
  content: string | null;
  error?: string;
}
