import mongoose, { Document, Schema } from 'mongoose';

export interface IContent extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  content: string;
  contentType: 'blog' | 'product' | 'social' | 'other';
  prompt: string;
  jobId?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContentSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      default: '',
    },
    contentType: {
      type: String,
      enum: ['blog', 'product', 'social', 'other'],
      required: true,
    },
    prompt: {
      type: String,
      required: true,
    },
    jobId: {
      type: String,
      unique: true,
      sparse: true,
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'pending',
    },
    error: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

ContentSchema.index({ userId: 1, createdAt: -1 });
ContentSchema.index({ jobId: 1 });

export default mongoose.model<IContent>('Content', ContentSchema);
