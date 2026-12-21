import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createFeed,windowStats} from './stream.js';
const events=Array.from({length:20},(_,i)=>({time:i,ms:i+1,channel:i%2?'Web':'Mobile',failed:i===4}));
test('nearest-rank percentile',()=>assert.equal(windowStats(events,19,20).p95,19));
test('boundary excludes old and future events',()=>assert.deepEqual(windowStats(events,10,2).buckets,[1,1]));
test('channel filter',()=>assert.equal(windowStats(events,19,20,'Web').count,10));
test('fractional errors',()=>assert.equal(windowStats(events,19,20).errors,0.05));
test('empty stream',()=>assert.equal(windowStats([],0,5).p95,null));
test('seeded playback',()=>assert.deepEqual(createFeed()(0),createFeed()(0)));
test('bucket sum matches total',()=>{
  const sample=windowStats(events,19,10);
  assert.equal(sample.buckets.reduce((a,b)=>a+b),sample.count);
});
