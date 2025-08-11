import { graphql } from 'relay-runtime';

export const PollOptionFragment = graphql`
  fragment PollOptionFragment on PollOption {
    id
    text
    voteCount
    isVoted
  }
`;
