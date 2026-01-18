/**
 * AfterOne - Application Configuration
 * 
 * This file contains all configurable settings for the application.
 * Update values here to customize branding, theme, and content across the entire app.
 */

export const APP_CONFIG = {
  // ============================================
  // BRANDING
  // ============================================
  branding: {
    name: 'AfterOne',
    tagline: 'AI-Powered Content Generation Platform',
    description: 'Generate high-quality content with advanced AI technology',
    favicon: '/images/after-one-logo-transparent.png',
    logo: '/images/after-one-logo.png',
  },

  copyright:{
    name:"Jobeda Nur",
    year: new Date().getFullYear(),
    link: "https://jobeda-nur-akhi.vercel.app/"
  },

  // ============================================
  // THEME COLORS (Tailwind CSS classes)
  // ============================================
  theme: {
    // Primary brand color - used for main actions, highlights
    primary: {
      bg: 'bg-blue-600',
      bgHover: 'hover:bg-blue-700',
      text: 'text-blue-600',
      border: 'border-blue-600',
      light: 'bg-blue-50',
      gradient: 'from-blue-600 to-cyan-600',
    },
    
    // Secondary accent color
    secondary: {
      bg: 'bg-cyan-600',
      bgHover: 'hover:bg-cyan-700',
      text: 'text-cyan-600',
      border: 'border-cyan-600',
      light: 'bg-cyan-50',
    },
    
    // Status colors
    success: {
      bg: 'bg-green-600',
      text: 'text-green-600',
      light: 'bg-green-50',
      border: 'border-green-600',
    },
    
    warning: {
      bg: 'bg-yellow-600',
      text: 'text-yellow-600',
      light: 'bg-yellow-50',
      border: 'border-yellow-600',
    },
    
    danger: {
      bg: 'bg-red-600',
      text: 'text-red-600',
      light: 'bg-red-50',
      border: 'border-red-600',
    },
    
    // Neutral colors
    neutral: {
      bg: 'bg-gray-100',
      text: 'text-gray-700',
      border: 'border-gray-300',
    },
  },

  // ============================================
  // PAGE CONTENT
  // ============================================
  content: {
    // Landing/Home Page
    home: {
      hero: {
        title: 'Generate Amazing Content with AI',
        subtitle: 'Transform your ideas into high-quality content in seconds with our advanced AI-powered platform.',
        cta: 'Get Started Free',
      }
    },

    // Login Page
    login: {
      title: 'Welcome Back',
      subtitle: 'Sign in to continue generating amazing content',
      submitButton: 'Sign In',
      forgotPassword: 'Forgot Password?',
      signupLink: "Don't have an account? Sign up",
    },

    // Register Page
    register: {
      title: 'Create Account',
      subtitle: 'Join AfterOne and start creating content with AI',
      submitButton: 'Create Account',
      loginLink: 'Already have an account? Sign in',
    },

    // Dashboard
    dashboard: {
      greeting: 'Welcome back',
      stats: {
        total: 'Total Content',
        completed: 'Completed',
        processing: 'Processing',
        failed: 'Failed',
      },
      emptyState: {
        title: 'No content yet',
        description: 'Create your first AI-generated content to get started',
        cta: 'Create Content',
      },
    },

    // Create Page
    create: {
      title: 'Create New Content',
      subtitle: 'Fill in the details below to generate your content',
      form: {
        titleLabel: 'Content Title',
        titlePlaceholder: 'Enter a descriptive title...',
        typeLabel: 'Content Type',
        promptLabel: 'Prompt',
        promptPlaceholder: 'Describe what you want to generate. Be as specific as possible...',
        submitButton: 'Generate Content',
      },
      contentTypes: [
        { value: 'blog', label: '📝 Blog Post' },
        { value: 'article', label: '📰 Article' },
        { value: 'social', label: '📱 Social Media' },
        { value: 'email', label: '✉️ Email' },
        { value: 'product', label: '🛍️ Product Description' },
        { value: 'story', label: '📖 Story' },
      ],
      examples: [
        {
          title: 'Blog Post Example',
          prompt: 'Write a comprehensive blog post about AI trends in 2026, including examples and statistics.',
        },
        {
          title: 'Social Media Example',
          prompt: 'Create an engaging Instagram caption for a tech product launch with relevant hashtags.',
        },
        {
          title: 'Product Description',
          prompt: 'Write a compelling product description for wireless earbuds with noise cancellation.',
        },
        {
          title: 'Email Newsletter',
          prompt: 'Draft a professional newsletter announcing new features in our software platform.',
        },
      ],
      countdown: {
        title: 'Generating Your Content',
        subtitle: 'Please wait while our AI processes your request...',
      },
    },

    // Content Detail Page
    detail: {
      actions: {
        edit: 'Edit',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        regenerate: 'Regenerate',
        copy: 'Copy',
        download: 'Download',
        analyzeSentiment: 'Analyze Sentiment',
      },
      metadata: {
        created: 'Created',
        updated: 'Updated',
        words: 'Words',
        characters: 'Characters',
      },
      sentiment: {
        title: 'Sentiment Analysis',
        overall: 'Overall Sentiment',
        positive: 'Positive',
        negative: 'Negative',
        neutral: 'Neutral',
      },
    },
  },

  // ============================================
  // SETTINGS
  // ============================================
  settings: {
    // Content generation
    generation: {
      defaultTimeout: 60, // seconds
      maxRetries: 3,
    },
    
    // Validation rules
    validation: {
      minTitleLength: 3,
      maxTitleLength: 200,
      minPromptLength: 10,
      maxPromptLength: 2000,
      minPasswordLength: 6,
    },
    
    // Pagination
    pagination: {
      itemsPerPage: 12,
    },
  },

  // ============================================
  // LINKS
  // ============================================
  links: {
    documentation: '#',
    support: '#',
    privacy: '#',
    terms: '#',
    github: 'https://github.com/yourusername/afterone',
  },

  // ============================================
  // SEO
  // ============================================
  seo: {
    title: 'AfterOne - AI Content Generation Platform',
    description: 'Generate high-quality content with advanced AI technology. Fast, accurate, and secure content creation for blogs, social media, emails, and more.',
    keywords: 'AI content generation, content creation, AI writing, blog generator, social media content',
    author: 'AfterOne Team',
    ogImage: '/images/after-one-logo.png',
  },
} as const;

// Type exports for TypeScript intellisense
export type AppConfig = typeof APP_CONFIG;
export type ThemeColor = keyof typeof APP_CONFIG.theme;
