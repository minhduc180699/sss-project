/**
 * @generated SignedSource<<e209f4c3c4e2c4f3878f2f461d7d77f0>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type PostMutationsLikePostMutation$variables = {
  id: string;
};
export type PostMutationsLikePostMutation$data = {
  readonly likePost: {
    readonly id: string;
    readonly likeCount: number;
  };
};
export type PostMutationsLikePostMutation = {
  response: PostMutationsLikePostMutation$data;
  variables: PostMutationsLikePostMutation$variables;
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
    "name": "likePost",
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
    "name": "PostMutationsLikePostMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "PostMutationsLikePostMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "2a65fcdfbfed6fcc58e5f0bc4f7bef3d",
    "id": null,
    "metadata": {},
    "name": "PostMutationsLikePostMutation",
    "operationKind": "mutation",
    "text": "mutation PostMutationsLikePostMutation(\n  $id: ID!\n) {\n  likePost(id: $id) {\n    id\n    likeCount\n  }\n}\n"
  }
};
})();

(node as any).hash = "a8f3551339d3ff68a75becc11d691d76";

export default node;
