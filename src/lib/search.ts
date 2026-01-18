// Predictive search utility using local filtering
export interface SearchSuggestion {
  id: string;
  title: string;
  relevance: number;
}

export const generateSearchSuggestions = (
  query: string,
  contents: Array<{ _id: string; title: string; prompt: string; content?: string }>
): SearchSuggestion[] => {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const normalizedQuery = query.toLowerCase().trim();
  const words = normalizedQuery.split(/\s+/);

  const suggestions = contents
    .map((content) => {
      let relevance = 0;
      const title = content.title.toLowerCase();
      const prompt = content.prompt.toLowerCase();
      const contentText = (content.content || '').toLowerCase();

      // Exact title match (highest priority)
      if (title === normalizedQuery) {
        relevance += 100;
      }

      // Title starts with query
      if (title.startsWith(normalizedQuery)) {
        relevance += 50;
      }

      // Title contains query
      if (title.includes(normalizedQuery)) {
        relevance += 30;
      }

      // Prompt contains query
      if (prompt.includes(normalizedQuery)) {
        relevance += 20;
      }

      // Content contains query
      if (contentText.includes(normalizedQuery)) {
        relevance += 10;
      }

      // Word-by-word matching
      words.forEach((word) => {
        if (title.includes(word)) relevance += 5;
        if (prompt.includes(word)) relevance += 3;
        if (contentText.includes(word)) relevance += 1;
      });

      return {
        id: content._id,
        title: content.title,
        relevance,
      };
    })
    .filter((item) => item.relevance > 0)
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 5); // Top 5 suggestions

  return suggestions;
};

export const highlightMatch = (text: string, query: string): string => {
  if (!query) return text;

  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<mark class="bg-yellow-200">$1</mark>');
};
