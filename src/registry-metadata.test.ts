// server.json is what the official MCP Registry lists. The registry checks that the npm package it names
// carries the same mcpName, so the name and both versions have to move with package.json on every release.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const pkg = read("../package.json");
const server = read("../server.json");

describe("MCP Registry metadata (server.json)", () => {
  it("names the server as package.json's mcpName", () => {
    assert.equal(server.name, pkg.mcpName);
  });
  it("has package.json's version, for the server and its npm package", () => {
    assert.equal(server.version, pkg.version);
    assert.equal(server.packages[0].identifier, pkg.name);
    assert.equal(server.packages[0].version, pkg.version);
  });
  it("keeps the description within the registry's 100 characters", () => {
    assert.ok(server.description.length <= 100, `${server.description.length} characters`);
  });
});
