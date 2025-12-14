import { DEEPSEEK_API_KEY, DEEPSEEK_BASE_URL } from '../constants';
import { SimplifiedTweet, AIAnalysisResult } from '../types';

export const analyzeTweetsWithDeepSeek = async (tweets: SimplifiedTweet[], keyword: string): Promise<AIAnalysisResult> => {
  
  if (tweets.length === 0) {
      throw new Error("No tweets found to analyze.");
  }

  // Prepare the data for the prompt to save context window, keep it minimal
  const tweetsForPrompt = tweets.map(t => ({
    user: t.name,
    handle: t.username,
    text: t.text,
    likes: t.likes
  }));

  const prompt = `
    You are a social media analyst. Analyze the following tweets about the keyword: "${keyword}".
    
    Return a valid JSON object with the following fields (do not add markdown formatting):
    1. "heatScore": A number between 0 and 100 indicating the current intensity/heat of the discussion based on the content and engagement.
    2. "summary": A concise paragraph summarizing the general sentiment and main events mentioned.
    3. "keyAccounts": An array of objects representing the most impactful accounts in this list. Each object must have:
       - "username": The exact handle from the input.
       - "name": The display name.
       - "opinion": A brief summary of their specific viewpoint or contribution to this topic.

    Tweets Data:
    ${JSON.stringify(tweetsForPrompt)}
  `;

  try {
    const response = await fetch(`${DEEPSEEK_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: "You are a helpful assistant that outputs strict JSON." },
          { role: "user", content: prompt }
        ],
        stream: false
      })
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`DeepSeek API Error: ${err}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
        throw new Error("DeepSeek returned empty content.");
    }

    // Sanitize and parse JSON (handle potential markdown backticks)
    const jsonStr = content.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(jsonStr) as AIAnalysisResult;

    // Hydrate the keyAccounts with profile pictures from the original tweet data
    const hydratedKeyAccounts = result.keyAccounts.map(account => {
        const originalTweet = tweets.find(t => t.username === account.username);
        return {
            ...account,
            profile_pic_url: originalTweet?.profile_pic_url || 'https://picsum.photos/200'
        };
    });

    return {
        ...result,
        keyAccounts: hydratedKeyAccounts
    };

  } catch (error) {
    console.error("DeepSeek Analysis Failed:", error);
    throw error;
  }
};
