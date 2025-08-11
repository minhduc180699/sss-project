// Legacy hook (updated to use Relay internally)
export { usePosts } from './usePosts';

// New Relay hooks
export {
  useGetPosts,
  useGetPost,
  useSearchPosts,
  useCreatePost,
  useUpdatePost,
  useDeletePost,
  useLikePost,
  useUnlikePost
} from './useRelayPosts';
