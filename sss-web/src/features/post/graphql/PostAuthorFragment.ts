import { graphql } from 'relay-runtime';

export const PostAuthorFragment = graphql`
  fragment PostAuthorFragment on User {
    id
    name
    avatar
  }
`;
