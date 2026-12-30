const assert = require("node:assert/strict");
const { getCustomEndpoint } = require("../dist/helpers");

assert.equal(getCustomEndpoint({}), undefined);
const local = { OPENAI_API_BASE: "http://localhost:8080/team/v1/", AI_CLI_MODEL: "local/one" };
assert.deepEqual(getCustomEndpoint({ ...local, OPENAI_API_KEY: "other" }), {
  baseURL: "http://localhost:8080/team/v1",
  model: "local/one",
  apiKey: "unused",
});
assert.equal(getCustomEndpoint({ ...local, AI_CLI_API_KEY: "test" }).apiKey, "test");
assert.throws(() => getCustomEndpoint({ ...local, AI_CLI_MODEL: "" }), /AI_CLI_MODEL/);
assert.throws(() => getCustomEndpoint({ ...local, OPENAI_API_BASE: "not a URL" }), /OPENAI_API_BASE/);
assert.throws(() => getCustomEndpoint({ ...local, OPENAI_API_BASE: "http://example.org/v1" }), /HTTPS/);
