export interface Article {
  id: string;
  title: string;
  summaryPoints: string[];
  category: string;
  readTime: string;
  imageUrl: string;
  author: string;
  authorAvatar: string;
  likes: number;
  saves: number;
  shares: number;
  publishedTime: string;
}