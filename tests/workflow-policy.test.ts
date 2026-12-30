// Copyright the Xquik contributors.
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { test } from "node:test";
import fc from "fast-check";
import { checkWorkflowListing } from "../scripts/check-public-contract.ts";
import {
  NON_OPENSSF_PROJECT_NAMES,
  OPENSSF_PROJECT_NAMES,
  REFERENCE_REPOSITORY_NAMES,
  SHARED_REPOSITORY_NAMES,
} from "../scripts/public-projects.ts";

const release = { name: "release.yml", type: "file" };
const withoutWorkflows = [
  ...SHARED_REPOSITORY_NAMES,
  ...REFERENCE_REPOSITORY_NAMES,
  "x-twitter-mcp",
  "x-twitter-scraper-go",
  "x-twitter-scraper-php",
  "xquik-raycast",
  "xquik-supabase",
];
const approvedPackages = [...OPENSSF_PROJECT_NAMES, ...NON_OPENSSF_PROJECT_NAMES].filter(
  (name) => !withoutWorkflows.includes(name),
);
const allRepositories = [...approvedPackages, ...withoutWorkflows];

test("all 18 approved packages can keep release.yml", () => {
  assert.equal(approvedPackages.length, 18);
  for (const repo of approvedPackages) checkWorkflowListing(repo, [release]);
});

test("every repository can omit workflows", () => {
  for (const repo of allRepositories) checkWorkflowListing(repo, []);
});

test("other repositories cannot keep even release.yml", () => {
  for (const repo of [...withoutWorkflows, "new-package"]) {
    assert.throws(() => checkWorkflowListing(repo, [release]));
  }
});

test("no repository can add another workflow alone or beside release.yml", () => {
  for (const repo of allRepositories) {
    for (const name of ["ci.yml", "release.yaml", "Release.yml", "release.yml.bak"]) {
      const other = { name, type: "file" };
      assert.throws(() => checkWorkflowListing(repo, [other]));
      assert.throws(() => checkWorkflowListing(repo, [release, other]));
    }
  }
});

test("the checker rejects malformed listings, directories, and symlinks", () => {
  for (const listing of [
    null,
    release,
    [{ name: "release.yml" }],
    [release, release],
    [{ ...release, type: "dir" }],
    [{ ...release, type: "symlink" }],
  ]) {
    assert.throws(() => checkWorkflowListing("hermes-tweet", listing));
  }
});

test("the release exception requires an exact repository and filename", () => {
  fc.assert(
    fc.property(fc.string({ minLength: 1 }), (suffix) => {
      assert.throws(() => checkWorkflowListing(`hermes-tweet${suffix}`, [release]));
      assert.throws(() => checkWorkflowListing("hermes-tweet", [{ ...release, name: `release.yml${suffix}` }]));
    }),
  );
});
