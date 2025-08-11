import { graphql } from 'relay-runtime';
import { PostListItemFragment } from './PostListItemFragment';

// Query to get posts with pagination
export const GetPostsQuery = graphql`
  query PostQueriesGetPostsQuery(
    $authorId: String
    $postType: PostType
    $limit: Int
    $offset: Int
  ) {
    posts(authorId: $authorId, postType: $postType, limit: $limit, offset: $offset) {
      posts {
        ...PostListItemFragment
      }
      hasNextPage
    }
  }
`;

// Query to get a single post
export const GetPostQuery = graphql`
  query PostQueriesGetPostQuery($id: ID!) {
    post(id: $id) {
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

// Query to search posts
export const SearchPostsQuery = graphql`
  query PostQueriesSearchPostsQuery(
    $keyword: String!
    $limit: Int
    $offset: Int
  ) {
    searchPosts(keyword: $keyword, limit: $limit, offset: $offset) {
      posts {
        ...PostListItemFragment
      }
      hasNextPage
    }
  }
`;
