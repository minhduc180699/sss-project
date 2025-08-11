/**
 * @generated SignedSource<<2dfa009a1d3233c5d4b18625591e67b2>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type PostType = "ANNOUNCEMENT" | "EVENT" | "IMAGE" | "POLL" | "STORY" | "TEXT" | "VIDEO" | "%future added value";
export type UpdatePostInput = {
  allowedViewers?: ReadonlyArray<string | null | undefined> | null | undefined;
  content?: string | null | undefined;
  eventEndTime?: any | null | undefined;
  eventLocation?: string | null | undefined;
  eventStartTime?: any | null | undefined;
  imageUrls?: ReadonlyArray<string | null | undefined> | null | undefined;
  isPublic?: boolean | null | undefined;
  pollEndTime?: any | null | undefined;
  pollOptions?: ReadonlyArray<PollOptionInput | null | undefined> | null | undefined;
  postType?: PostType | null | undefined;
  tags?: ReadonlyArray<string | null | undefined> | null | undefined;
  thumbnailUrl?: string | null | undefined;
  title?: string | null | undefined;
  videoUrls?: ReadonlyArray<string | null | undefined> | null | undefined;
};
export type PollOptionInput = {
  imageUrl?: string | null | undefined;
  text: string;
};
export type PostMutationsUpdatePostMutation$variables = {
  id: string;
  input: UpdatePostInput;
};
export type PostMutationsUpdatePostMutation$data = {
  readonly updatePost: {
    readonly authorAvatar: string | null | undefined;
    readonly authorId: string;
    readonly authorName: string | null | undefined;
    readonly commentCount: number;
    readonly content: string;
    readonly createdAt: any;
    readonly id: string;
    readonly imageUrls: ReadonlyArray<string | null | undefined> | null | undefined;
    readonly likeCount: number;
    readonly pollOptions: ReadonlyArray<{
      readonly id: string;
      readonly isVoted: boolean | null | undefined;
      readonly text: string;
      readonly voteCount: number;
    } | null | undefined> | null | undefined;
    readonly postType: PostType;
    readonly updatedAt: any;
  };
};
export type PostMutationsUpdatePostMutation = {
  response: PostMutationsUpdatePostMutation$data;
  variables: PostMutationsUpdatePostMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "id"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "input"
  }
],
v1 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "id",
  "storageKey": null
},
v2 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "id",
        "variableName": "id"
      },
      {
        "kind": "Variable",
        "name": "input",
        "variableName": "input"
      }
    ],
    "concreteType": "Post",
    "kind": "LinkedField",
    "name": "updatePost",
    "plural": false,
    "selections": [
      (v1/*: any*/),
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "content",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "postType",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "authorId",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "authorName",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "authorAvatar",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "createdAt",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "updatedAt",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "likeCount",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "commentCount",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "imageUrls",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "concreteType": "PollOption",
        "kind": "LinkedField",
        "name": "pollOptions",
        "plural": true,
        "selections": [
          (v1/*: any*/),
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "text",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "voteCount",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "isVoted",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "PostMutationsUpdatePostMutation",
    "selections": (v2/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "PostMutationsUpdatePostMutation",
    "selections": (v2/*: any*/)
  },
  "params": {
    "cacheID": "f50d08ef0671224d4be4b4d9d0a7ce61",
    "id": null,
    "metadata": {},
    "name": "PostMutationsUpdatePostMutation",
    "operationKind": "mutation",
    "text": "mutation PostMutationsUpdatePostMutation(\n  $id: ID!\n  $input: UpdatePostInput!\n) {\n  updatePost(id: $id, input: $input) {\n    id\n    content\n    postType\n    authorId\n    authorName\n    authorAvatar\n    createdAt\n    updatedAt\n    likeCount\n    commentCount\n    imageUrls\n    pollOptions {\n      id\n      text\n      voteCount\n      isVoted\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "2aa167af98aa6e10fa37094f7c5d72cd";

export default node;
