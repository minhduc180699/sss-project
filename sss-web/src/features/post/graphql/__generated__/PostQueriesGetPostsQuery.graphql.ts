/**
 * @generated SignedSource<<d57edfda40f8dead0fa7c137e35284f8>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type PostType = "ANNOUNCEMENT" | "EVENT" | "IMAGE" | "POLL" | "STORY" | "TEXT" | "VIDEO" | "%future added value";
export type PostQueriesGetPostsQuery$variables = {
  authorId?: string | null | undefined;
  limit?: number | null | undefined;
  offset?: number | null | undefined;
  postType?: PostType | null | undefined;
};
export type PostQueriesGetPostsQuery$data = {
  readonly posts: {
    readonly hasNextPage: boolean;
    readonly posts: ReadonlyArray<{
      readonly " $fragmentSpreads": FragmentRefs<"PostListItemFragment">;
    }>;
  };
};
export type PostQueriesGetPostsQuery = {
  response: PostQueriesGetPostsQuery$data;
  variables: PostQueriesGetPostsQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "authorId"
},
v1 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "limit"
},
v2 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "offset"
},
v3 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "postType"
},
v4 = [
  {
    "kind": "Variable",
    "name": "authorId",
    "variableName": "authorId"
  },
  {
    "kind": "Variable",
    "name": "limit",
    "variableName": "limit"
  },
  {
    "kind": "Variable",
    "name": "offset",
    "variableName": "offset"
  },
  {
    "kind": "Variable",
    "name": "postType",
    "variableName": "postType"
  }
],
v5 = {
  "alias": null,
  "args": null,
  "kind": "ScalarField",
  "name": "hasNextPage",
  "storageKey": null
};
return {
  "fragment": {
    "argumentDefinitions": [
      (v0/*: any*/),
      (v1/*: any*/),
      (v2/*: any*/),
      (v3/*: any*/)
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "PostQueriesGetPostsQuery",
    "selections": [
      {
        "alias": null,
        "args": (v4/*: any*/),
        "concreteType": "PostConnection",
        "kind": "LinkedField",
        "name": "posts",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "Post",
            "kind": "LinkedField",
            "name": "posts",
            "plural": true,
            "selections": [
              {
                "args": null,
                "kind": "FragmentSpread",
                "name": "PostListItemFragment"
              }
            ],
            "storageKey": null
          },
          (v5/*: any*/)
        ],
        "storageKey": null
      }
    ],
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [
      (v0/*: any*/),
      (v3/*: any*/),
      (v1/*: any*/),
      (v2/*: any*/)
    ],
    "kind": "Operation",
    "name": "PostQueriesGetPostsQuery",
    "selections": [
      {
        "alias": null,
        "args": (v4/*: any*/),
        "concreteType": "PostConnection",
        "kind": "LinkedField",
        "name": "posts",
        "plural": false,
        "selections": [
          {
            "alias": null,
            "args": null,
            "concreteType": "Post",
            "kind": "LinkedField",
            "name": "posts",
            "plural": true,
            "selections": [
              {
                "alias": null,
                "args": null,
                "kind": "ScalarField",
                "name": "id",
                "storageKey": null
              },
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
              }
            ],
            "storageKey": null
          },
          (v5/*: any*/)
        ],
        "storageKey": null
      }
    ]
  },
  "params": {
    "cacheID": "4b4173e1903f679e212a9940b9fdb414",
    "id": null,
    "metadata": {},
    "name": "PostQueriesGetPostsQuery",
    "operationKind": "query",
    "text": "query PostQueriesGetPostsQuery(\n  $authorId: String\n  $postType: PostType\n  $limit: Int\n  $offset: Int\n) {\n  posts(authorId: $authorId, postType: $postType, limit: $limit, offset: $offset) {\n    posts {\n      ...PostListItemFragment\n      id\n    }\n    hasNextPage\n  }\n}\n\nfragment PostListItemFragment on Post {\n  id\n  content\n  postType\n  authorId\n  authorName\n  authorAvatar\n  createdAt\n  likeCount\n  commentCount\n  imageUrls\n}\n"
  }
};
})();

(node as any).hash = "a2e3de2b2ec806298d5daf5faa77241e";

export default node;
