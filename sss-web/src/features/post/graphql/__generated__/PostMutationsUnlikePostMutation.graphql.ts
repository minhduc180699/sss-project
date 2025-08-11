/**
 * @generated SignedSource<<a78b38e6c58073882bd7d4e5d445f110>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type PostMutationsUnlikePostMutation$variables = {
  id: string;
};
export type PostMutationsUnlikePostMutation$data = {
  readonly unlikePost: {
    readonly id: string;
    readonly likeCount: number;
  };
};
export type PostMutationsUnlikePostMutation = {
  response: PostMutationsUnlikePostMutation$data;
  variables: PostMutationsUnlikePostMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "id"
  }
],
v1 = [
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
    "name": "unlikePost",
    "plural": false,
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
        "name": "likeCount",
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
    "name": "PostMutationsUnlikePostMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "PostMutationsUnlikePostMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "ff94bfac4aa21b65a008b84622025817",
    "id": null,
    "metadata": {},
    "name": "PostMutationsUnlikePostMutation",
    "operationKind": "mutation",
    "text": "mutation PostMutationsUnlikePostMutation(\n  $id: ID!\n) {\n  unlikePost(id: $id) {\n    id\n    likeCount\n  }\n}\n"
  }
};
})();

(node as any).hash = "9b1c62e41332f765af609db1281146d5";

export default node;
