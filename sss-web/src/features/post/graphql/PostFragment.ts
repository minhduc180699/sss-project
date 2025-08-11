import { graphql } from 'relay-runtime';
import { PollOptionFragment } from './PollOptionFragment';

export const PostFragment = graphql`
  fragment PostFragment on Post {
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
      ...PollOptionFragment
    }
  }
`;
