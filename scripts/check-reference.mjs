// Check that each API operation has one stable, reachable playground page.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root), "utf8");
const config = JSON.parse(read("docs.json"));
const spec = JSON.parse(read("openapi.json"));
const index = read("api.mdx");
const reference = config.navigation.groups.find(({ group }) => group === "API reference");
assert(reference, "The API reference group is missing");

const expected = new Set();
for (const [path, item] of Object.entries(spec.paths)) {
  for (const method of ["get", "post", "put", "patch", "delete", "head", "options", "trace"]) {
    if (item[method]) expected.add(method.toUpperCase() + " " + path);
  }
}

const seen = new Set();
for (const section of reference.pages.filter((entry) => typeof entry === "object")) {
  assert(index.includes("## " + section.group + "\n"), "Missing section heading: " + section.group);
  for (const page of section.pages) {
    const match = /^openapi: \/openapi\.json (.+)$/m.exec(read(page + ".mdx"));
    assert(match, "Missing playground binding: " + page);
    const [, operation] = match;
    assert(expected.has(operation), "Unknown operation: " + operation);
    assert(!seen.has(operation), "Duplicate operation: " + operation);
    assert(index.includes("](/" + page + ")"), "Missing directory link: " + page);
    seen.add(operation);
  }
}
assert.deepEqual(seen, expected, "The navigation must include every OpenAPI operation");
console.log("Verified " + seen.size + " operation pages and directory links.");
