import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { ContentState, Content, GenerateContentRequest, JobStatus } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return { Authorization: `Bearer ${token}` };
};

const initialState: ContentState = {
  contents: [],
  currentContent: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  },
};

// Async thunks
export const generateContent = createAsyncThunk(
  'content/generate',
  async (data: GenerateContentRequest, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/content/generate`,
        data,
        { headers: getAuthHeader() }
      );
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Generation failed');
    }
  }
);

export const checkJobStatus = createAsyncThunk(
  'content/checkStatus',
  async (jobId: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/content/${jobId}/status`,
        { headers: getAuthHeader() }
      );
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Status check failed');
    }
  }
);

export const fetchContents = createAsyncThunk(
  'content/fetchAll',
  async (params: { page?: number; limit?: number; status?: string; contentType?: string }, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
      if (params.status) queryParams.append('status', params.status);
      if (params.contentType) queryParams.append('contentType', params.contentType);

      const response = await axios.get(
        `${API_URL}/api/content?${queryParams.toString()}`,
        { headers: getAuthHeader() }
      );
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Fetch failed');
    }
  }
);

export const fetchContent = createAsyncThunk(
  'content/fetchOne',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/content/${id}`,
        { headers: getAuthHeader() }
      );
      return response.data.data.content;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Fetch failed');
    }
  }
);

export const updateContent = createAsyncThunk(
  'content/update',
  async ({ id, data }: { id: string; data: { title?: string; content?: string } }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_URL}/api/content/${id}`,
        data,
        { headers: getAuthHeader() }
      );
      return response.data.data.content;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Update failed');
    }
  }
);

export const deleteContent = createAsyncThunk(
  'content/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await axios.delete(
        `${API_URL}/api/content/${id}`,
        { headers: getAuthHeader() }
      );
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Delete failed');
    }
  }
);

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentContent: (state) => {
      state.currentContent = null;
    },
    updateContentStatus: (state, action: PayloadAction<{ contentId: string; status: string; content?: string }>) => {
      const index = state.contents.findIndex(c => c._id === action.payload.contentId);
      if (index !== -1) {
        state.contents[index].status = action.payload.status as any;
        if (action.payload.content) {
          state.contents[index].content = action.payload.content;
        }
      }
      if (state.currentContent && state.currentContent._id === action.payload.contentId) {
        state.currentContent.status = action.payload.status as any;
        if (action.payload.content) {
          state.currentContent.content = action.payload.content;
        }
      }
    },
  },
  extraReducers: (builder) => {
    // Generate Content
    builder.addCase(generateContent.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(generateContent.fulfilled, (state) => {
      state.loading = false;
    });
    builder.addCase(generateContent.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Contents
    builder.addCase(fetchContents.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchContents.fulfilled, (state, action) => {
      state.loading = false;
      state.contents = action.payload.contents;
      state.pagination = action.payload.pagination;
    });
    builder.addCase(fetchContents.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Single Content
    builder.addCase(fetchContent.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchContent.fulfilled, (state, action: PayloadAction<Content>) => {
      state.loading = false;
      state.currentContent = action.payload;
    });
    builder.addCase(fetchContent.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Update Content
    builder.addCase(updateContent.fulfilled, (state, action: PayloadAction<Content>) => {
      const index = state.contents.findIndex(c => c._id === action.payload._id);
      if (index !== -1) {
        state.contents[index] = action.payload;
      }
      if (state.currentContent && state.currentContent._id === action.payload._id) {
        state.currentContent = action.payload;
      }
    });

    // Delete Content
    builder.addCase(deleteContent.fulfilled, (state, action: PayloadAction<string>) => {
      state.contents = state.contents.filter(c => c._id !== action.payload);
      if (state.currentContent && state.currentContent._id === action.payload) {
        state.currentContent = null;
      }
    });
  },
});

export const { clearError, clearCurrentContent, updateContentStatus } = contentSlice.actions;
export default contentSlice.reducer;
