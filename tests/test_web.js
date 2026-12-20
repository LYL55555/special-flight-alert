/* Run from the repository root with node --test tests/test_web.js. */
const {test} = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");

test("local scan, empty results, and failure explanations", async () => {
  const src = fs.readFileSync("web/app.js", "utf8");
  const ctx = vm.createContext({
    window: {}, location: {protocol:"http:"}, AbortController, setTimeout, clearTimeout
  });
  vm.runInContext(fs.readFileSync("web/config.js","utf8"),ctx);
  vm.runInContext(src.slice(0, src.indexOf("const hosted =")),ctx);
  vm.runInContext(src.slice(src.indexOf("function failedScan"),src.indexOf("async function scanAirport")),ctx);
  const scan = () => ctx.fetchScan("PVD");
  ctx.fetch = async url => {
    assert.equal(url, "/api/scan?airport=PVD");
    return {ok:true, json:async () => ({airport:"PVD", flights:[], count:0})};
  };
  assert.equal((await scan()).count,0);
  ctx.fetch = async () => ({status:429});
  assert.equal((await scan()).error_code,"local_limit");
  ctx.fetch = async () => ({ok:true, json:async () => ({airport:"PVD", flights:[], status:"degraded",error_code:"denied"})});
  assert.equal((await scan()).error_code,"denied");
  ctx.fetch = async () => ({ok:true,json:async()=>({})});
  assert.equal((await scan()).error_code,"invalid_response");
  ctx.fetch = async () => { throw new TypeError("connection refused"); };
  assert.equal((await scan()).error_code,"offline");
});
