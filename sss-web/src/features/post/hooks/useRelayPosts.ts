import { useLazyLoadQuery, useMutation } from 'react-relay';
import { useCallback } from 'react';
import { relayEnvironment } from '../../../shared/services/relayEnvironment';
import { 
  GetPostsQuery, 
  GetPostQuery, 
  SearchPostsQuery 
} from '../graphql/PostQueries';
import { 
  CreatePostMutation,
  UpdatePostMutation,
  DeletePostMutation,
  LikePostMutation,
  UnlikePostMutation
} from '../graphql/PostMutations';
import { PostFilters, CreatePostRequest, UpdatePostRequest } from '../types/post.types';

// Hook to get posts with pagination
export const useGetPosts = (filters?: PostFilters) => {
  const variables = {
    authorId: filters?.authorId,
    postType: filters?.type,
    limit: filters?.size || 20,
    offset: (filters?.page || 0) * (filters?.size || 20)
  };

  const data = useLazyLoadQuery(
    GetPostsQuery,
    variables
  );

  return {
    posts: (data as any)?.posts?.posts || [],
    hasNextPage: (data as any)?.posts?.hasNextPage || false,
    error: null,
    isLoading: false,
    refetch: () => {} // TODO: Implement refetch
  };
};

// Hook to get a single post
export const useGetPost = (id: string) => {
  const data = useLazyLoadQuery(
    GetPostQuery,
    { id }
  );

  return {
    post: (data as any)?.post,
    error: null,
    isLoading: false,
    refetch: () => {} // TODO: Implement refetch
  };
};

// Hook to search posts
export const useSearchPosts = (filters: PostFilters) => {
  const variables = {
    keyword: filters?.keyword || '',
    limit: filters?.size || 20,
    offset: (filters?.page || 0) * (filters?.size || 20)
  };

  const data = useLazyLoadQuery(
    SearchPostsQuery,
    variables
  );

  return {
    posts: (data as any)?.searchPosts?.posts || [],
    hasNextPage: (data as any)?.searchPosts?.hasNextPage || false,
    error: null,
    isLoading: false,
    refetch: () => {} // TODO: Implement refetch
  };
};

// Hook to create post
export const useCreatePost = () => {
  const [commit, isInFlight] = useMutation(CreatePostMutation);

  const createPost = useCallback((input: CreatePostRequest) => {
    return new Promise((resolve, reject) => {
      commit({
        variables: { input },
        onCompleted: (response, errors) => {
          if (errors) {
            reject(errors[0]);
          } else {
            resolve((response as any).createPost);
          }
        },
        onError: reject
      });
    });
  }, [commit]);

  return { createPost, isInFlight };
};

// Hook to update post
export const useUpdatePost = () => {
  const [commit, isInFlight] = useMutation(UpdatePostMutation);

  const updatePost = useCallback((id: string, input: UpdatePostRequest) => {
    return new Promise((resolve, reject) => {
      commit({
        variables: { id, input },
        onCompleted: (response, errors) => {
          if (errors) {
            reject(errors[0]);
          } else {
            resolve((response as any).updatePost);
          }
        },
        onError: reject
      });
    });
  }, [commit]);

  return { updatePost, isInFlight };
};

// Hook to delete post
export const useDeletePost = () => {
  const [commit, isInFlight] = useMutation(DeletePostMutation);

  const deletePost = useCallback((id: string) => {
    return new Promise((resolve, reject) => {
      commit({
        variables: { id },
        onCompleted: (response, errors) => {
          if (errors) {
            reject(errors[0]);
          } else {
            resolve((response as any).deletePost);
          }
        },
        onError: reject
      });
    });
  }, [commit]);

  return { deletePost, isInFlight };
};

// Hook to like post
export const useLikePost = () => {
  const [commit, isInFlight] = useMutation(LikePostMutation);

  const likePost = useCallback((id: string) => {
    return new Promise((resolve, reject) => {
      commit({
        variables: { id },
        onCompleted: (response, errors) => {
          if (errors) {
            reject(errors[0]);
          } else {
            resolve((response as any).likePost);
          }
        },
        onError: reject
      });
    });
  }, [commit]);

  return { likePost, isInFlight };
};

// Hook to unlike post
export const useUnlikePost = () => {
  const [commit, isInFlight] = useMutation(UnlikePostMutation);

  const unlikePost = useCallback((id: string) => {
    return new Promise((resolve, reject) => {
      commit({
        variables: { id },
        onCompleted: (response, errors) => {
          if (errors) {
            reject(errors[0]);
          } else {
            resolve((response as any).unlikePost);
          }
        },
        onError: reject
      });
    });
  }, [commit]);

  return { unlikePost, isInFlight };
};
