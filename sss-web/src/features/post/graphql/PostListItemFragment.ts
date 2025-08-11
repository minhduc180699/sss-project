import { graphql } from 'relay-runtime';

export const PostListItemFragment = graphql`
  fragment PostListItemFragment on Post {
    id
    content
    postType
    authorId
    authorName
    authorAvatar
    createdAt
    likeCount
    commentCount
    imageUrls
  }
`;
