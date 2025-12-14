import { RAPID_API_KEY, RAPID_API_HOST, RAPID_API_BASE_URL } from '../constants';
import { TweetRaw, SimplifiedTweet } from '../types';

export const searchTweets = async (keyword: string): Promise<SimplifiedTweet[]> => {
  const url = `${RAPID_API_BASE_URL}/search?q=${encodeURIComponent(keyword)}&count=20`;
  
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': RAPID_API_KEY,
      'x-rapidapi-host': RAPID_API_HOST
    }
  };

  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Twitter API Error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();

    // The API structure for twitter241 can vary, but usually returns a 'result' or 'tweets' array.
    // Based on common patterns for this specific API provider:
    // It might return { results: [...] } or { timeline: [...] }
    
    // Let's attempt to normalize the data. 
    // If the API call structure is slightly different in the live version, this mapping needs adjustment.
    // Assuming 'result' contains the tweets.
    
    const tweets: any[] = data.result || data.tweets || [];
    
    if (!Array.isArray(tweets)) {
      console.warn("Unexpected API response structure:", data);
      return [];
    }

    return tweets.map((t: any) => {
        // Map the raw API response to our SimplifiedTweet type
        // The structure 't' depends on the specific RapidAPI endpoint response format.
        // We handle a generic structure found in 'twitter241'.
        const user = t.user || {};
        return {
            name: user.name || 'Unknown',
            username: user.username || 'unknown',
            text: t.text || '',
            profile_pic_url: user.profile_pic_url || '',
            followers: user.follower_count || 0,
            likes: t.favorite_count || 0,
        };
    });

  } catch (error) {
    console.error("Failed to fetch tweets:", error);
    throw error;
  }
};
