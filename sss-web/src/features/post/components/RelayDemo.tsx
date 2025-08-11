import React, { useState } from 'react';
import { 
  useGetPosts, 
  useCreatePost, 
  useLikePost, 
  useUnlikePost,
  useDeletePost 
} from '../hooks/useRelayPosts';
import { CreatePostRequest } from '../types/post.types';
import toast from 'react-hot-toast';

export const RelayDemo: React.FC = () => {
  const [page, setPage] = useState(0);
  const [newPostContent, setNewPostContent] = useState('');

  // Relay hooks
  const { 
    posts, 
    hasNextPage, 
    error, 
    isLoading, 
    refetch 
  } = useGetPosts({ page, size: 10 });
  
  const { createPost, isInFlight: isCreating } = useCreatePost();
  const { likePost, isInFlight: isLiking } = useLikePost();
  const { unlikePost, isInFlight: isUnliking } = useUnlikePost();
  const { deletePost, isInFlight: isDeleting } = useDeletePost();

  const handleCreatePost = async () => {
    if (!newPostContent.trim()) return;

    try {
      const postData: CreatePostRequest = {
        content: newPostContent,
        type: 'TEXT',
        images: [],
        pollOptions: []
      };

      await createPost(postData);
      setNewPostContent('');
      toast.success('Post created successfully!');
      refetch(); // Refresh the list
    } catch (error) {
      toast.error('Failed to create post');
      console.error('Error creating post:', error);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      await likePost(postId);
      toast.success('Post liked!');
      refetch();
    } catch (error) {
      toast.error('Failed to like post');
    }
  };

  const handleUnlike = async (postId: string) => {
    try {
      await unlikePost(postId);
      toast.success('Post unliked!');
      refetch();
    } catch (error) {
      toast.error('Failed to unlike post');
    }
  };

  const handleDelete = async (postId: string) => {
    try {
      await deletePost(postId);
      toast.success('Post deleted!');
      refetch();
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  return (
    <div className="relay-demo">
      <h2>Relay Demo</h2>
      
      {/* Create Post Form */}
      <div className="create-post-form">
        <h3>Create New Post</h3>
        <textarea
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          placeholder="What's on your mind?"
          disabled={isCreating}
        />
        <button 
          onClick={handleCreatePost}
          disabled={isCreating || !newPostContent.trim()}
        >
          {isCreating ? 'Creating...' : 'Create Post'}
        </button>
      </div>

      {/* Posts List */}
      <div className="posts-list">
        <h3>Posts ({posts.length})</h3>
        
        {isLoading && page === 0 ? (
          <div>Loading posts...</div>
        ) : (
          <>
            {posts.map((post: any) => (
              <div key={post.id} className="post-item">
                <div className="post-header">
                  <strong>{post.authorName || 'Unknown'}</strong>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="post-content">{post.content}</div>
                <div className="post-actions">
                  <button
                    onClick={() => handleLike(post.id)}
                    disabled={isLiking || isUnliking}
                  >
                    🤍 {post.likeCount}
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    disabled={isDeleting}
                    className="delete-btn"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
            
            {hasNextPage && (
              <button 
                onClick={handleLoadMore}
                disabled={isLoading}
                className="load-more-btn"
              >
                {isLoading ? 'Loading...' : 'Load More'}
              </button>
            )}
          </>
        )}
      </div>

      {/* Relay Features Demo */}
      <div className="relay-features">
        <h3>Relay Features Demonstrated</h3>
        <ul>
          <li>✅ Type-safe GraphQL queries and mutations</li>
          <li>✅ Automatic caching and normalization</li>
          <li>✅ Optimistic updates (UI updates immediately)</li>
          <li>✅ Error handling with rollback</li>
          <li>✅ Loading states for better UX</li>
          <li>✅ Pagination support</li>
          <li>✅ Real-time data synchronization</li>
        </ul>
      </div>
    </div>
  );
};
