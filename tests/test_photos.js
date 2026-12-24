const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function setup(fetch) {
  const ctx = vm.createContext({window:{}, fetch, AbortController, setTimeout, clearTimeout});
  for (const name of ["catalog", "boston", "photos"]) {
    vm.runInContext(fs.readFileSync("web/"+name+".js", "utf8"),ctx);
  }
  return ctx.window;
}

test("all archived flights have credited local photos and substitutions are explicit", () => {
  const {FlightPhotos, BostonSample, AircraftPhotos} = setup();
  for (const photo of Object.values(AircraftPhotos)) {
    assert.equal(fs.readFileSync("web/"+photo.src).readUInt16BE(),0xffd8);
    assert.ok(photo.author && photo.license && photo.title);
    assert.match(photo.link,/^https:\/\/commons.wikimedia.org\//);
    assert.match(photo.licenseUrl,/^https:\/\/creativecommons.org\//);
  }
  const photos = BostonSample.map(FlightPhotos.archive);
  assert.equal(photos.length,40);
  for (const [idx, p] of photos.entries()) {
    assert.ok(p);
    assert.equal(p.type, BostonSample[idx].aircraft_type);
    if (!p.reference) assert.equal(p, AircraftPhotos[BostonSample[idx].registration]);
  }
  assert.equal(photos.filter(p=>p.reference).length,4);
  assert.equal(FlightPhotos.archive({registration:"D-AIMC",aircraft_type:"A333"}),null);
});

test("live photos deduplicate repeated registrations and include provider credit and link", async () => {
  let calls=0;
  const {FlightPhotos} = setup(async url=>{
    calls++;
    assert.equal(url,"https://api.planespotters.net/pub/photos/reg/N123AB");
    return {ok:true, json:async()=>({photos:[{thumbnail_large:{src:"https://example.org/a.jpg"},
      photographer:"Jane",link:"https://example.org/original"}]})};
  });
  const [a,b] = await Promise.all(["N123AB","n123ab"].map(FlightPhotos.lookup));
  assert.equal(calls,1);
  assert.equal(a,b);
  assert.equal(a.author,"Jane");
  assert.equal(a.link,"https://example.org/original");
  assert.equal(a.src,"https://example.org/a.jpg");
});

test("missing registration or photo service failure leaves a usable board",async()=>{
  let calls=0;
  const {FlightPhotos} = setup(async()=>{calls++;throw Error("offline")});
  assert.equal(await FlightPhotos.lookup(""),null);
  assert.equal(await FlightPhotos.lookup("N111AB"),null);
  assert.equal(calls,1);
});

test("English is the default regardless of browser locale, and both languages cover the UI",()=>{
  const src=fs.readFileSync("web/app.js","utf8");
  const ctx=vm.createContext({window:{},navigator:{language:"zh-CN"}});
  vm.runInContext(src.slice(0,src.indexOf("const hosted ="))+src.slice(src.indexOf("let currentLanguage"),src.indexOf("function t("))+"this.copy=COPY;this.lang=currentLanguage;",ctx);
  assert.equal(ctx.lang,"en");
  assert.deepEqual(Object.keys(ctx.copy.en).sort(),Object.keys(ctx.copy.zh).sort());
  for (const [,key] of fs.readFileSync("web/index.html","utf8").matchAll(/data-i18n="([^"]+)"/g)) {
    assert.ok(ctx.copy.en[key] && ctx.copy.zh[key],key);
  }
});
