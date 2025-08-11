/**
 * @generated SignedSource<<0f2575451b3ac303c8acc078ade337f1>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type PostType = "ANNOUNCEMENT" | "EVENT" | "IMAGE" | "POLL" | "STORY" | "TEXT" | "VIDEO" | "%future added value";
export type PostQueriesGetPostQuery$variables = {
  id: string;
};
export type PostQueriesGetPostQuery$data = {
  readonly post: {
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
  } | null | undefined;
};
export type PostQueriesGetPostQuery = {
  response: PostQueriesGetPostQuery$data;
  variables: PostQueriesGetPostQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "id"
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
      }
    ],
    "concreteType": "Post",
    "kind": "LinkedField",
    "name": "post",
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
    "name": "PostQueriesGetPostQuery",
    "selections": (v2/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "PostQueriesGetPostQuery",
    "selections": (v2/*: any*/)
  },
  "params": {
    "cacheID": "aed556b2dfddfd010e445d4c1f5a1227",
    "id": null,
    "metadata": {},
    "name": "PostQueriesGetPostQuery",
    "operationKind": "query",
    "text": "query PostQueriesGetPostQuery(\n  $id: ID!\n) {\n  post(id: $id) {\n    id\n    content\n    postType\n    authorId\n    authorName\n    authorAvatar\n    createdAt\n    updatedAt\n    likeCount\n    commentCount\n    imageUrls\n    pollOptions {\n      id\n      text\n      voteCount\n      isVoted\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "c6d32d5979b847c759ba3c2253a29c46";

export default node;
