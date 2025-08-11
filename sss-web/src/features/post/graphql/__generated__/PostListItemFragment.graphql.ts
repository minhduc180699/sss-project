/**
 * @generated SignedSource<<d4d97902b5b9f7e725104adc91cf7e36>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
export type PostType = "ANNOUNCEMENT" | "EVENT" | "IMAGE" | "POLL" | "STORY" | "TEXT" | "VIDEO" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type PostListItemFragment$data = {
  readonly authorAvatar: string | null | undefined;
  readonly authorId: string;
  readonly authorName: string | null | undefined;
  readonly commentCount: number;
  readonly content: string;
  readonly createdAt: any;
  readonly id: string;
  readonly imageUrls: ReadonlyArray<string | null | undefined> | null | undefined;
  readonly likeCount: number;
  readonly postType: PostType;
  readonly " $fragmentType": "PostListItemFragment";
};
export type PostListItemFragment$key = {
  readonly " $data"?: PostListItemFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"PostListItemFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "PostListItemFragment",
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
  "type": "Post",
  "abstractKey": null
};

(node as any).hash = "6386e382186fed07367cb59a2d050e12";

export default node;
