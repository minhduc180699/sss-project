import { useState } from 'react';
import { Post, PostFilters } from '../types/post.types';
import { useGetPosts, useCreatePost, useUpdatePost, useDeletePost } from './useRelayPosts';

export const usePosts = (filters?: PostFilters) => {
  const [page, setPage] = useState(0);
  
  // Use Relay hooks
  const { 
    posts, 
    hasNextPage, 
    error, 
    isLoading, 
    refetch 
  } = useGetPosts({ 
    ...filters, 
    page, 
    size: filters?.size || 20 
  });
  
  const { createPost, isInFlight: isCreating } = useCreatePost();
  const { updatePost, isInFlight: isUpdating } = useUpdatePost();
  const { deletePost, isInFlight: isDeleting } = useDeletePost();

  const refreshPosts = () => {
    refetch();
  };

  const addPost = async (postData: any) => {
    try {
      const newPost = await createPost(postData);
      return newPost;
    } catch (error) {
      console.error('Error adding post:', error);
      throw error;
    }
  };

  const updatePostById = async (id: string, postData: any) => {
    try {
      const updatedPost = await updatePost(id, postData);
      return updatedPost;
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    }
  };

  const removePost = async (postId: string) => {
    try {
      await deletePost(postId);
    } catch (error) {
      console.error('Error removing post:', error);
      throw error;
    }
  };

  const loadMore = () => {
    setPage(prev => prev + 1);
  };

  return {
    posts,
    hasNextPage,
    loading: isLoading,
    error: null, // Error is now always null from useGetPosts
    isCreating,
    isUpdating,
    isDeleting,
    refreshPosts,
    addPost,
    updatePost: updatePostById,
    removePost,
    loadMore
  };
};
