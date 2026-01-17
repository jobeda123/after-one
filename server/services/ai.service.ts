import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AIzaSyDLGerptBxabecyFix7x1Oa_Q0OcZE-Td8');

export interface GenerateContentParams {
  prompt: string;
  contentType: 'blog' | 'product' | 'social' | 'other';
}

export const generateAIContent = async ({
  prompt,
  contentType,
}: GenerateContentParams): Promise<string> => {
  try {
    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'AIzaSyDLGerptBxabecyFix7x1Oa_Q0OcZE-Td8') {
      throw new Error('Please configure a valid GEMINI_API_KEY in your .env file');
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Create enhanced prompt based on content type
    const enhancedPrompts = {
      blog: `Write a comprehensive blog post outline about: ${prompt}. 
Include:
- Engaging title
- Introduction
- 3-5 main sections with subpoints
- Conclusion
- Call to action

Make it informative and engaging.`,
      
      product: `Create a compelling product description for: ${prompt}.
Include:
- Product name
- Key features and benefits (at least 5)
- Target audience
- Unique selling points
- Call to action

Make it persuasive and highlight value.`,
      
      social: `Create 3 engaging social media captions about: ${prompt}.
Include:
- Caption 1: Instagram style (with emojis)
- Caption 2: LinkedIn professional style
- Caption 3: Twitter/X concise style

Make them attention-grabbing and platform-appropriate.`,
      
      other: `Generate creative content about: ${prompt}. 
Make it engaging, informative, and well-structured.`,
    };

    const enhancedPrompt = enhancedPrompts[contentType] || enhancedPrompts.other;

    const result = await model.generateContent(enhancedPrompt);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error: any) {
    console.error('AI Generation Error:', error);
    
    if (error.message?.includes('API_KEY')) {
      throw new Error('Invalid or missing API key. Please configure GEMINI_API_KEY in your environment.');
    }
    
    throw new Error(`AI content generation failed: ${error.message}`);
  }
};

// Fallback for testing without API key
export const generateMockContent = (prompt: string, contentType: string): string => {
  return `[MOCK CONTENT - Configure GEMINI_API_KEY for real AI generation]

Content Type: ${contentType.toUpperCase()}
Prompt: ${prompt}

This is a placeholder response. To get real AI-generated content:
1. Get a free API key from: https://makersuite.google.com/app/apikey
2. Add it to your .env file as GEMINI_API_KEY=your-key-here
3. Restart the server

Generated at: ${new Date().toISOString()}`;
};
