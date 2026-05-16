import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    ar: String,
  },
  slug: {
    type: String,
    unique: true,
  },
  category: {
    type: String,
    enum: ['محلي', 'عالمي', 'رياضة', 'تكنولوجيا', 'أعمال', 'متابع'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  breaking: {
    type: Boolean,
    default: false,
  },
  views: {
    type: Number,
    default: 0,
  },
  published: {
    type: Boolean,
    default: false,
  },
  publishedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export const Article = mongoose.models.Article || mongoose.model('Article', articleSchema);
