export interface TweetRaw {
  tweet_id: string;
  creation_date: string;
  text: string;
  media_url: string[];
  video_url: string[];
  user: {
    creation_date: string;
    user_id: string;
    username: string;
    name: string;
    follower_count: number;
    following_count: number;
    favourites_count: number;
    is_private: boolean;
    is_verified: boolean;
    is_blue_verified: boolean;
    description: string;
    external_url: string;
    profile_pic_url: string;
    profile_banner_url: string;
  };
  language: string;
  favorite_count: number;
  retweet_count: number;
  reply_count: number;
  quote_count: number;
  views: number;
}

export interface SimplifiedTweet {
  name: string;
  username: string;
  text: string;
  profile_pic_url: string;
  followers: number;
  likes: number;
}

export interface KeyAccountAnalysis {
  username: string;
  name: string;
  opinion: string;
  profile_pic_url?: string; // Hydrated from original data
}

export interface AIAnalysisResult {
  heatScore: number; // 0-100
  summary: string;
  keyAccounts: KeyAccountAnalysis[];
}
