const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const {FlightStats: stats} = require("../web/insights.js");
const {FlightWatch: watch} = require("../web/online.js");

test("archive supports both case replays without access to the network or storage", () => {
  const ctx = {window:{}};
  vm.runInNewContext(fs.readFileSync("web/boston.js","utf8"),ctx);
  const flights = ctx.window.BostonSample;
  const sample = stats.prepare({sample:true, flights});
  assert.equal(flights.length,40);
  assert.equal(flights.filter(f=>f.movement==="arrival").length,24);
  assert.ok(flights.every(f=>f.origin && f.destination && Date.parse(f.primary_time)));
  assert.equal(sample.scope,"archive");
  assert.equal(sample.history,undefined);
  const jumbo = stats.rarity(sample,flights.find(f=>f.flight_number==="LH422"));
  assert.deepEqual(jumbo,{type:"B744",count:2,total:40,sameTail:2,percent:5,past:null});
  assert.equal(stats.rarity(sample,flights[0]).sameTail,4);
});

test("frequency counts all known types before scoring and filters, ignoring repeated pages", () => {
  const row = (id,type) => ({flight:{identification:{row:id},aircraft:{model:{code:type}},
    airport:{destination:{timezone:{name:"America/New_York"}}},time:{scheduled:{arrival:1797825120}}}});
  const packet = {result:{request:{code:"BOS"},response:{airport:{pluginData:{schedule:{
    arrivals:{data:[row(1,"B744"),row(2,"A320"),row(3,null)]}}}}}}};
  const board = watch.schedule([packet,packet],"BOS",1797741720);
  assert.equal(board.scanned,3);
  assert.equal(board.count,1);
  const current = stats.prepare(board);
  assert.equal(current.history,null);
  assert.equal(stats.rarity(current,board.flights[0]).percent,50);
  assert.equal(stats.prepare({...board,imported:true}).scope,"import");
  const nearby = watch.nearby({ac:[{t:"A388"},{t:"A320"},{t:"A388",seen:400}]},"BOS");
  assert.equal(stats.prepare(nearby).known,2);
  assert.equal(stats.prepare(nearby).history,undefined);
});

test("rolling 90 past UTC dates, aircraft changes, repeats and airport isolation", () => {
  const db = new Map();
  const storage = {getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
  const day = 86400, today = 20000*day;
  const scan = (n,rows=[],airport="BOS")=>stats.updateHistory(storage,airport,rows,today+n*day);
  const a = ["B744","D-AAAA",today+300,"arrival|1"];
  const b = ["A320","N809JB",today+400,"departure|1"];
  assert.equal(scan(0,[a,b]).coverage,0);
  scan(0,[a,["B744","D-BBBB",today+400,"departure|1"]]);
  assert.equal(scan(1).types.get("B744"),2);
  assert.equal(scan(1).coverage,1);
  assert.equal(scan(1,[],"PVD").coverage,0);
  assert.equal(scan(90).types.get("B744"),2);
  assert.equal(scan(91).coverage,0);
  assert.ok(!JSON.stringify([...db]).includes("D-AAAA"));
});
