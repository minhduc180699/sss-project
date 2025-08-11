/**
 * @generated SignedSource<<a92e37593db744e853e040a9999353a6>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type PostAuthorFragment$data = {
  readonly avatar: string | null | undefined;
  readonly id: string;
  readonly name: string;
  readonly " $fragmentType": "PostAuthorFragment";
};
export type PostAuthorFragment$key = {
  readonly " $data"?: PostAuthorFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"PostAuthorFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "PostAuthorFragment",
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
      "name": "name",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "avatar",
      "storageKey": null
    }
  ],
  "type": "User",
  "abstractKey": null
};

(node as any).hash = "3bbb9eb0bad36003cf5f6f08c59244c1";

export default node;
