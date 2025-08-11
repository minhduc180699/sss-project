/**
 * @generated SignedSource<<ed30d799a718e2d0312dcc783d74cc20>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type PollOptionFragment$data = {
  readonly id: string;
  readonly isVoted: boolean | null | undefined;
  readonly text: string;
  readonly voteCount: number;
  readonly " $fragmentType": "PollOptionFragment";
};
export type PollOptionFragment$key = {
  readonly " $data"?: PollOptionFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"PollOptionFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "PollOptionFragment",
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
  "type": "PollOption",
  "abstractKey": null
};

(node as any).hash = "4ff67a0b1a8fa87f929f5654a47c88e3";

export default node;
