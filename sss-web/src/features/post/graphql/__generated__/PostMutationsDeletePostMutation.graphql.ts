/**
 * @generated SignedSource<<fa8a2ac50f73138f6cc68d1dd0d9c586>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type PostMutationsDeletePostMutation$variables = {
  id: string;
};
export type PostMutationsDeletePostMutation$data = {
  readonly deletePost: {
    readonly id: string;
  };
};
export type PostMutationsDeletePostMutation = {
  response: PostMutationsDeletePostMutation$data;
  variables: PostMutationsDeletePostMutation$variables;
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
    "name": "deletePost",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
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
    "name": "PostMutationsDeletePostMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "PostMutationsDeletePostMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "2f75553d6804d0fb9dce5ac343cb9af2",
    "id": null,
    "metadata": {},
    "name": "PostMutationsDeletePostMutation",
    "operationKind": "mutation",
    "text": "mutation PostMutationsDeletePostMutation(\n  $id: ID!\n) {\n  deletePost(id: $id) {\n    id\n  }\n}\n"
  }
};
})();

(node as any).hash = "b7fc93c88bb112cf1e8b867deb5a6abf";

export default node;
