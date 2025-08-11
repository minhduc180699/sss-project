import { 
  Post, 
  CreatePostRequest, 
  UpdatePostRequest, 
  PostFilters 
} from '../types/post.types';
import { 
  useGetPosts,
  useGetPost,
  useSearchPosts,
  useCreatePost,
  useUpdatePost,
  useDeletePost,
  useLikePost,
  useUnlikePost
} from '../hooks/useRelayPosts';

// Export hooks for direct use in components
export {
  useGetPosts,
  useGetPost,
  useSearchPosts,
  useCreatePost,
  useUpdatePost,
  useDeletePost,
  useLikePost,
  useUnlikePost
};

// Legacy service methods for backward compatibility
// These now use Relay hooks internally
export const postService = {
  async getPosts(filters?: PostFilters): Promise<{ posts: Post[], hasNextPage: boolean }> {
    // This is now handled by useGetPosts hook
    // Keeping for backward compatibility
    throw new Error('Use useGetPosts hook instead of postService.getPosts');
  },

  async getPost(id: string): Promise<Post> {
    // This is now handled by useGetPost hook
    // Keeping for backward compatibility
    throw new Error('Use useGetPost hook instead of postService.getPost');
  },

  async createPost(data: CreatePostRequest): Promise<Post> {
    // This is now handled by useCreatePost hook
    // Keeping for backward compatibility
    throw new Error('Use useCreatePost hook instead of postService.createPost');
  },

  async updatePost(id: string, data: UpdatePostRequest): Promise<Post> {
    // This is now handled by useUpdatePost hook
    // Keeping for backward compatibility
    throw new Error('Use useUpdatePost hook instead of postService.updatePost');
  },

  async deletePost(id: string): Promise<void> {
    // This is now handled by useDeletePost hook
    // Keeping for backward compatibility
    throw new Error('Use useDeletePost hook instead of postService.deletePost');
  },

  async searchPosts(filters: PostFilters): Promise<{ posts: Post[], hasNextPage: boolean }> {
    // This is now handled by useSearchPosts hook
    // Keeping for backward compatibility
    throw new Error('Use useSearchPosts hook instead of postService.searchPosts');
  },

  async likePost(id: string): Promise<void> {
    // This is now handled by useLikePost hook
    // Keeping for backward compatibility
    throw new Error('Use useLikePost hook instead of postService.likePost');
  },

  async unlikePost(id: string): Promise<void> {
    // This is now handled by useUnlikePost hook
    // Keeping for backward compatibility
    throw new Error('Use useUnlikePost hook instead of postService.unlikePost');
  },

  async votePoll(postId: string, optionId: string): Promise<void> {
    // Vote poll functionality removed as it's not in the schema
    // Keeping for backward compatibility
    throw new Error('Vote poll functionality is not available in the current schema');
  }
};
