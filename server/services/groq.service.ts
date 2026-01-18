import Groq from "groq-sdk";

export interface GroqParams {
  prompt: string;
  contentType: "blog" | "product" | "social" | "other";
}

export const generateGroqContent = async ({
  prompt,
  contentType,
}: GroqParams): Promise<string> => {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error(
      "GROQ_API_KEY not configured. Get free key at https://console.groq.com/keys",
    );
  }

  const groq = new Groq({ apiKey });

  // System prompts for different content types
  const systemPrompts = {
    blog: `You are an expert blog writer. Create comprehensive, engaging blog posts with clear structure, valuable insights, and a compelling narrative. Use headings, subheadings, and proper formatting.`,

    product: `You are a professional product copywriter. Write persuasive, benefit-focused product descriptions that convert readers into customers. Highlight unique value propositions and use compelling language.`,

    social: `You are a social media marketing expert. Create engaging, platform-specific content that captures attention, drives engagement, and encourages sharing.`,

    other: `You are a creative content writer. Generate high-quality, well-structured content that is informative, engaging, and tailored to the audience.`,
  };

  const userPrompts = {
    blog: `Write a detailed and engaging blog post about: "${prompt}"

Structure your blog post with:
- A catchy, SEO-friendly title
- An engaging introduction that hooks the reader
- 3-5 well-developed main sections with subheadings
- Practical examples or insights in each section
- A strong conclusion with key takeaways
- A clear call-to-action

Aim for 500-800 words. Make it informative and easy to read.`,

    product: `Create a compelling product description for: "${prompt}"

Include:
- A catchy product name and headline
- 5-7 key features with corresponding benefits
- Target audience and use cases
- What makes this product unique
- Social proof or trust indicators (if applicable)
- A strong, action-oriented call-to-action

Focus on benefits over features and use persuasive language.`,

    social: `Create 3 different social media posts about: "${prompt}"

**Post 1 - Instagram Style:**
- Engaging caption with emojis
- Conversational tone
- 3-5 relevant hashtags
- Call to action (like, comment, share)

**Post 2 - LinkedIn Professional Style:**
- Professional tone
- Value-focused content
- Industry insights
- Professional hashtags

**Post 3 - Twitter/X Style:**
- Concise and punchy (under 280 characters)
- Engaging hook
- 1-2 hashtags
- Clear message

**Post 4 - Facebook Style:**
- Friendly and approachable tone
- Engaging question or statement
- 2-3 relevant hashtags
- Call to action (like, comment, share)

Make each post platform-appropriate and engaging.`,

    other: `Create high-quality content about: "${prompt}"

Generate well-structured, informative content that:
- Has a clear introduction
- Is organized into logical sections
- Provides valuable information
- Uses appropriate tone and style
- Ends with a strong conclusion

Make it engaging and reader-friendly.`,
  };

  try {
    console.log("🚀 Generating content with Groq (llama-3.3-70b-versatile)");

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: systemPrompts[contentType] || systemPrompts.other,
        },
        {
          role: "user",
          content: userPrompts[contentType] || userPrompts.other,
        },
      ],
      model: "llama-3.3-70b-versatile", // Fast, high-quality, free
      temperature: 0.8,
      max_tokens: 2048,
      top_p: 0.95,
      stream: false,
    });

    const generatedContent = completion.choices[0]?.message?.content;

    if (!generatedContent) {
      throw new Error("Empty response from Groq");
    }

    console.log(
      `✅ Groq content generated successfully (${generatedContent.length} characters)`,
    );
    return generatedContent;
  } catch (error: any) {
    console.error("❌ Groq Generation Error:", error.message);

    // Handle specific error types
    if (error.status === 401) {
      throw new Error(
        "Invalid Groq API key. Get free key at https://console.groq.com/keys",
      );
    }

    if (error.status === 429) {
      throw new Error("Groq rate limit exceeded. Wait a moment and try again.");
    }

    throw new Error(`Groq generation failed: ${error.message}`);
  }
};

// Mock content fallback
export const generateGroqMockContent = (
  prompt: string,
  contentType: string,
): string => {
  return `[DEMONSTRATION CONTENT - Add API Key for Real AI Generation]

📝 Content Type: ${contentType.toUpperCase()}
💡 Your Prompt: "${prompt}"

This is a demonstration showing the system works! To get real AI-generated content:

🔑 **Option 1: Groq (RECOMMENDED - FREE & FAST)**
   1. Visit: https://console.groq.com/keys
   2. Sign up (free, no credit card)
   3. Create an API key
   4. Add to .env: GROQ_API_KEY=your-key-here
   ✅ Completely free, very fast, no limits

🔑 **Option 2: Google Gemini (FREE)**
   1. Visit: https://aistudio.google.com/app/apikey
   2. Create API key
   3. Add to .env: GEMINI_API_KEY=your-key-here

🔑 **Option 3: OpenAI (PAID)**
   1. Visit: https://platform.openai.com/api-keys
   2. Add billing information
   3. Create API key

---

📊 **Sample Content Structure:**

**Title:** ${prompt} - Complete Guide

**Introduction:**
Welcome to this comprehensive guide about ${prompt}. In this article, we'll explore key aspects, provide practical insights, and help you understand the topic in depth.

**Main Points:**
1. Understanding the fundamentals
2. Key benefits and advantages
3. Practical applications
4. Best practices and tips
5. Common challenges and solutions

**Conclusion:**
${prompt} offers significant value when approached correctly. By following these guidelines, you can achieve excellent results.

**Call to Action:**
Ready to learn more? Start implementing these strategies today!

---

⏰ Generated: ${new Date().toISOString()}
🎯 Status: System operational - Add API key for real content
`;
};
