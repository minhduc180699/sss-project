import React, { useState } from 'react';
import { useGetPosts, useCreatePost, useLikePost, useUnlikePost } from '../hooks/useRelayPosts';
import PostCard from './PostCard';
import PostForm from './PostForm';
import { CreatePostRequest, Post } from '../types/post.types';
import toast from 'react-hot-toast';

export const PostList: React.FC = () => {
  const [page, setPage] = useState(0);
  
  // Use Relay hooks
  const { posts, hasNextPage, error, isLoading, refetch } = useGetPosts({ 
    page, 
    size: 20 
  });
  const { createPost, isInFlight: isCreating } = useCreatePost();
  const { likePost, isInFlight: isLiking } = useLikePost();
  const { unlikePost, isInFlight: isUnliking } = useUnlikePost();

  const handleCreatePost = async (postData: CreatePostRequest) => {
    try {
      await createPost(postData);
      toast.success('Post created successfully!');
      // Refetch posts to get the latest data
      refetch();
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error('Failed to create post');
    }
  };

  const handleLikePost = async (postId: string) => {
    try {
      await likePost(postId);
      toast.success('Post liked!');
      // Refetch posts to get updated like count
      refetch();
    } catch (error) {
      console.error('Error liking post:', error);
      toast.error('Failed to like post');
    }
  };

  const handleUnlikePost = async (postId: string) => {
    try {
      await unlikePost(postId);
      toast.success('Post unliked!');
      // Refetch posts to get updated like count
      refetch();
    } catch (error) {
      console.error('Error unliking post:', error);
      toast.error('Failed to unlike post');
    }
  };

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  if (isLoading && page === 0) {
    return <div>Loading posts...</div>;
  }

  return (
    <div className="post-list">
      <PostForm onSubmit={handleCreatePost} />
      
      <div className="posts-grid">
        {posts.map((post: Post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={() => handleLikePost(post.id)}
            onUnlike={() => handleUnlikePost(post.id)}
          />
        ))}
      </div>
      
      {hasNextPage && (
        <button 
          onClick={handleLoadMore}
          disabled={isLoading}
          className="load-more-btn"
        >
          {isLoading ? 'Loading...' : 'Load More Posts'}
        </button>
      )}
    </div>
  );
};
