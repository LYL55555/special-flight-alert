const test=require("node:test"), assert=require("node:assert/strict");
const watch=require("../web/online.js").FlightWatch;
function page(code="PVD"){
  return {result:{request:{code},response:{airport:{pluginData:{schedule:{arrivals:{page:{total:1},data:[{
    flight:{identification:{number:{default:"B61128"}},aircraft:{registration:"N775JB",model:{code:"A320"}},airport:{destination:{timezone:{name:"America/New_York"}}},time:{scheduled:{arrival:1797825120}}}
  }]}}}}}}};
}
test("scheduled livery, duplicate page, wrong airport and missing board",()=>{
  const result=watch.schedule([page(),page()],"PVD",1797741720);
  assert.equal(result.scanned,1);assert.equal(result.count,1);
  assert.match(result.flights[0].livery_name,/Vets in Blue/);
  assert.match(result.flights[0].primary_time_local,/22:52/);
  assert.throws(()=>watch.schedule([page()],"BOS"));
  assert.throws(()=>watch.schedule([{}],"PVD"));
});
test("live flights are separate, old positions ignored",()=>{
  const result=watch.nearby({ac:[{t:"B748",r:"D-ABYT",seen:1},{t:"A320"},{t:"A388",seen:222}]},"BOS");
  assert.equal(result.scanned,2);assert.equal(result.count,1);assert.equal(result.flights[0].movement,"nearby");
  assert.throws(()=>watch.nearby({ac:[],now:1000},"BOS"));
});
test("blocked board, then direct ADS-B and cache",async()=>{
  const urls=[];
  global.fetch=async url=>{urls.push(url);if(url.includes("flightradar24"))throw Error("blocked");return {ok:true,json:async()=>({ac:[{t:"A388"}]})}};
  assert.equal((await watch.scan("BOS")).nearby,true);
  assert.equal((await watch.scan("BOS")).cached,true);
  assert.equal(urls.length,2);assert.match(urls[1],/^https:\/\/api.adsb.lol/);
});
