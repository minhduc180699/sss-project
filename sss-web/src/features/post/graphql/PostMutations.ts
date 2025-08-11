import { graphql } from 'relay-runtime';

// Create post mutation
export const CreatePostMutation = graphql`
  mutation PostMutationsCreatePostMutation($input: CreatePostInput!) {
    createPost(input: $input) {
      id
      content
      postType
      authorId
      authorName
      authorAvatar
      createdAt
      updatedAt
      likeCount
      commentCount
      imageUrls
      pollOptions {
        id
        text
        voteCount
        isVoted
      }
    }
  }
`;

// Update post mutation
export const UpdatePostMutation = graphql`
  mutation PostMutationsUpdatePostMutation($id: ID!, $input: UpdatePostInput!) {
    updatePost(id: $id, input: $input) {
      id
      content
      postType
      authorId
      authorName
      authorAvatar
      createdAt
      updatedAt
      likeCount
      commentCount
      imageUrls
      pollOptions {
        id
        text
        voteCount
        isVoted
      }
    }
  }
`;

// Delete post mutation
export const DeletePostMutation = graphql`
  mutation PostMutationsDeletePostMutation($id: ID!) {
    deletePost(id: $id) {
      id
    }
  }
`;

// Like post mutation
export const LikePostMutation = graphql`
  mutation PostMutationsLikePostMutation($id: ID!) {
    likePost(id: $id) {
      id
      likeCount
    }
  }
`;

// Unlike post mutation
export const UnlikePostMutation = graphql`
  mutation PostMutationsUnlikePostMutation($id: ID!) {
    unlikePost(id: $id) {
      id
      likeCount
    }
  }
`;
