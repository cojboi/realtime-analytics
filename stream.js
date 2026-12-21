export function createFeed(seed=41) {
  let state=seed>>>0;
  const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
  return (time,burst=false)=>{
    const count=Math.floor((4+random()*12)*(burst?3:1));
    return Array.from({length:count},()=>({
      time,
      channel:['Web','Mobile','Partner'][Math.floor(random()*3)],
      ms:Math.round(35+random()**3*(burst?950:370)),
      failed:random()<(burst?0.13:0.025)
    }));
  };
}

export function windowStats(events, now, seconds, channel='All') {
  if (!Number.isInteger(seconds)||seconds<=0) throw Error('Invalid window');
  const buckets=Array(seconds).fill(0);
  const times=[];
  let failed=0;
  for (const event of events) {
    const age=now-event.time;
    if(age<0||age>=seconds||(channel!=='All'&&channel!==event.channel)) continue;
    buckets[seconds-1-Math.floor(age)]++;
    times.push(event.ms);
    failed+=Number(event.failed);
  }
  times.sort((a,b)=>a-b);
  const count=times.length;
  return {buckets,count,rate:count/seconds,errors:count?failed/count:0,
    p95:count?times[Math.ceil(count*0.95)-1]:null};
}
