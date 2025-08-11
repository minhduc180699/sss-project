export interface PostAuthor {
  id: string;
  name: string;
  avatar?: string;
}

export interface Post {
  id: string;
  content: string;
  author: PostAuthor;
  createdAt: string;
  updatedAt: string;
  likesCount: number;
  commentsCount: number;
  images?: string[];
  type: 'TEXT' | 'IMAGE' | 'POLL';
  pollOptions?: PollOption[];
  isLiked?: boolean;
}

export interface PollOption {
  id: string;
  text: string;
  votesCount: number;
  isVoted?: boolean;
}

export interface CreatePostRequest {
  content: string;
  images?: string[];
  type: 'TEXT' | 'IMAGE' | 'POLL';
  pollOptions?: { text: string }[];
}

export interface UpdatePostRequest {
  content?: string;
  images?: string[];
  pollOptions?: { text: string }[];
}

export interface PostFilters {
  page?: number;
  size?: number;
  authorId?: string;
  type?: string;
  keyword?: string;
}
