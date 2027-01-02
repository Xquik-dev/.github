// Copyright the Xquik contributors.
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { test } from "node:test";
import fc from "fast-check";
import { RELEASE_WORKFLOW_FILES, checkWorkflowListing } from "../scripts/check-public-contract.ts";
import {
  NON_OPENSSF_PROJECT_NAMES,
  OPENSSF_PROJECT_NAMES,
  REFERENCE_REPOSITORY_NAMES,
  SHARED_REPOSITORY_NAMES,
} from "../scripts/public-projects.ts";

const release = { name: "release.yml", type: "file" };
const publish = { name: "publish.yml", type: "file" };
const distinctReleaseWorkflows = [...new Set(RELEASE_WORKFLOW_FILES.values())];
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

function approvedWorkflow(repo: string) {
  const name = RELEASE_WORKFLOW_FILES.get(repo);
  assert.ok(name !== undefined, `Missing approved workflow mapping for ${repo}.`);
  return { name, type: "file" };
}

test("all 18 approved packages can keep only their approved release workflow", () => {
  assert.equal(approvedPackages.length, 18);
  assert.equal(RELEASE_WORKFLOW_FILES.size, 18);
  for (const repo of approvedPackages) {
    const workflow = approvedWorkflow(repo);
    checkWorkflowListing(repo, [workflow]);
    for (const otherName of distinctReleaseWorkflows) {
      if (otherName !== workflow.name) {
        assert.throws(() => checkWorkflowListing(repo, [{ name: otherName, type: "file" }]));
      }
    }
  }
});

test("every repository can omit workflows", () => {
  for (const repo of allRepositories) checkWorkflowListing(repo, []);
});

test("other repositories cannot keep any release workflow", () => {
  for (const repo of [...withoutWorkflows, "new-package"]) {
    for (const name of distinctReleaseWorkflows) {
      assert.throws(() => checkWorkflowListing(repo, [{ name, type: "file" }]));
    }
  }
});

test("no repository can add another workflow alone or beside its approved workflow", () => {
  for (const repo of allRepositories) {
    const allowed = RELEASE_WORKFLOW_FILES.get(repo);
    const allowedEntry = allowed === undefined ? release : { name: allowed, type: "file" };
    for (const name of ["ci.yml", "release.yaml", "Release.yml", "release.yml.bak", "publish.yaml"]) {
      const other = { name, type: "file" };
      assert.throws(() => checkWorkflowListing(repo, [other]));
      assert.throws(() => checkWorkflowListing(repo, [allowedEntry, other]));
    }
  }
});

test("the checker rejects malformed listings, directories, and symlinks", () => {
  for (const listing of [
    null,
    publish,
    [{ name: "publish.yml" }],
    [publish, publish],
    [{ ...publish, type: "dir" }],
    [{ ...publish, type: "symlink" }],
  ]) {
    assert.throws(() => checkWorkflowListing("hermes-tweet", listing));
  }
});

test("the release exception requires an exact repository and filename", () => {
  fc.assert(
    fc.property(fc.string({ minLength: 1 }), (suffix) => {
      assert.throws(() => checkWorkflowListing(`hermes-tweet${suffix}`, [publish]));
      assert.throws(() => checkWorkflowListing("hermes-tweet", [{ ...publish, name: `publish.yml${suffix}` }]));
      assert.throws(() => checkWorkflowListing(`prefect-xquik${suffix}`, [release]));
      assert.throws(() => checkWorkflowListing("prefect-xquik", [{ ...release, name: `release.yml${suffix}` }]));
    }),
  );
});
