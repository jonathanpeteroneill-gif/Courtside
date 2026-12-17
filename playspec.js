// Structured plays: players, spots, and per-phase actions (type, from/to, timing).
// Each spec is turned into playbook frames for the diagram + animation engine, so new plays only need data.
//
// Format
//   players: { "1": {at:[x,y], ball:true, role:"PG"}, ... }   half court: x 0-50, y 0-47, basket (25,5.25)
//   phases:  [{ title, note, actions:[ ... ] }]               positions carry over from phase to phase
//   action types
//     cut|run    {p, to:[[x,y],...], at?, dur?}               solid line + arrow, player moves
//     dribble    {p, to:[[x,y],...], at?, dur?}               zigzag line, player moves with the ball
//     screen     {p, to:[x,y], at?, dur?}                     solid line ending in a bar (T), screener moves to the spot
//     pass       {from, to, at?}                              dashed line, ball travels
//     read       {from, to, label?}                           dashed option line (drawn, not played)
//     shot       {p, at?}
//     label      {at:[x,y], text}
//     seal       {p}                                          "SEAL" marker at the player
(function(){
  const SPECS = window.PLAY_SPECS = window.PLAY_SPECS || [];

  SPECS.push({
    n: "Pistol – PnR to High-Low", sec: "halfcourt", type: "offense", call: "PISTOL",
    when: "Early offence off a push, or any time you want a ball screen on the wing. Three reads in one action: the roller, the kick-out, then the high-low.",
    s: "1 (PG) pushes up the right side with the ball. 2 in the right corner, 5 at the right block/elbow, 3 in the left corner, 4 on the left wing.",
    k: "1 pitches it ahead early, then fills the corner|5 sprints to the screen, sets it on 2's defender, then rolls hard to the rim|2 comes off the screen shoulder to shoulder, eyes on the roller first|4 lifts to the slot as the ball is kicked, catch ready|5 steps across and seals low on the left block: hands up, big target|3 stays spaced in the left corner the whole time",
    counters: "They switch the ball screen: 5 seals the smaller defender and rolls|Help comes from the left side: 2 kicks to 4, or skips to 3 in the corner|They front the post on the high-low: 4 swings to 3 and 5 seals again",
    links: ["Pick & Roll Basics","Pick & Roll Reads vs Coverage","High-Low Entry 2v2","Post Seal & Duck-in"],
    players: { "1": {at:[33,40], ball:true, role:"PG"}, "2": {at:[46,4]}, "5": {at:[35,16]}, "3": {at:[4,4]}, "4": {at:[6,23]} },
    phases: [
      { title: "Pitch", note: "1 dribbles to the right wing · 2 cuts up from the corner · 5 steps up to the screening spot · 1 pitches it to 2",
        actions: [
          {type:"dribble", p:"1", to:[[40,31]], at:0, dur:1.8},
          {type:"cut", p:"2", to:[[44,21]], at:0, dur:1.8},
          {type:"cut", p:"5", to:[[41,28]], at:0.3, dur:1.6},
          {type:"pass", from:"1", to:"2", at:1.9} ] },
      { title: "Pick and roll", note: "5 sets a ball screen on 2's defender · 2 dribbles off it to the middle · 5 rolls hard to the rim · 1 fills the right corner · READ 1: hit the roller",
        actions: [
          {type:"screen", p:"5", to:[42,24], at:0, dur:0.8},
          {type:"dribble", p:"2", to:[[38,23],[31,25]], at:0.9, dur:1.5},
          {type:"cut", p:"5", to:[[35,15],[29,7]], at:1.0, dur:1.5},
          {type:"cut", p:"1", to:[[46,18],[46,4]], at:0.6, dur:1.9},
          {type:"read", from:"2", to:"5", label:"Option 1: hit the roller"} ] },
      { title: "Kick out", note: "5 is covered: 2 kicks it to 4 · 4 lifts from the wing to the left slot as the pass arrives · READ 2",
        actions: [
          {type:"cut", p:"4", to:[[13,30]], at:0, dur:1.2},
          {type:"pass", from:"2", to:"4", at:0.8},
          {type:"label", at:[17,36.5], text:"Option 2: kick to 4"} ] },
      { title: "High-low", note: "5 steps across and seals on the left block · 4 passes down to 5 · READ 3 · 3 stays spaced in the left corner",
        actions: [
          {type:"cut", p:"5", to:[[23,8],[17,10]], at:0, dur:1.2},
          {type:"seal", p:"5"},
          {type:"pass", from:"4", to:"5", at:1.3},
          {type:"shot", p:"5", at:2.1},
          {type:"label", at:[10,16], text:"Option 3: high-low"} ] }
    ]
  });

  SPECS.push({
    n: "Chin", sec: "halfcourt", type: "offense", call: "CHIN",
    when: "Half-court set with four reads: the curl layup, the down screen shot, the step-up ball screen, then the high-low.",
    s: "1 (ball) right slot, 2 left slot, 3 left wing, 5 right elbow (high post), 4 right wing.",
    k: "Sharp passes, catch facing the rim|2 sprints through to the corner and stays spaced|3 can rip and attack left on the catch: no baseline help|5 screens three times: curl, down screen, step-up. Wide base, then go straight to the next job|4 waits for the screen, then curls tight, shoulder to shoulder|Step-up: screen the back of x1 so a switch leaves the defender on the wrong side|5 reverse pivots and seals low, big target",
    counters: "They go under the curl screen: 4 pops to the elbow for the shot|They switch the step-up screen: 5 seals the smaller defender for the high-low|Help comes from the left: 1 or 4 swings it to 3, or 3 to 2 in the corner",
    links: ["Learning Chin","Screening Fundamentals","Elbow Screen Reads 2v2","Pick & Roll Basics","High-Low Entry 2v2"],
    players: { "1": {at:[31,30], ball:true}, "2": {at:[19,30]}, "3": {at:[8,24]}, "5": {at:[34,19]}, "4": {at:[44,20]} },
    phases: [
      { title: "Entry and reversal", note: "1 passes to 2 · 2 reverses it to 3 on the left wing · 2 sprints through to the left corner · 1 cuts down the lane to the right block · 3 can rip and attack left on the catch: no baseline help",
        actions: [
          {type:"pass", from:"1", to:"2", at:0},
          {type:"pass", from:"2", to:"3", at:0.8},
          {type:"cut", p:"2", to:[[15,18],[4,4]], at:1.3, dur:1.6},
          {type:"cut", p:"1", to:[[29,18],[31,7]], at:0.6, dur:1.6} ] },
      { title: "Curl", note: "5 sets a screen for 4 · 4 curls tight off 5 into the lane · READ 1: if 4 is open, 3 hits 4 for the layup",
        actions: [
          {type:"screen", p:"5", to:[36,18], at:0, dur:0.7},
          {type:"cut", p:"4", to:[[39,21.5],[33.5,21],[29,14],[22,9]], at:0.7, dur:1.8},
          {type:"read", from:"3", to:"4", label:"Option 1: curl layup"} ] },
      { title: "Down screen", note: "Straight after the curl screen, 5 turns and down screens for 1 · 1 sprints off it to the top · READ 2: 3 hits 1 for the shot",
        actions: [
          {type:"screen", p:"5", to:[32,12], at:0, dur:0.8},
          {type:"cut", p:"1", to:[[33.5,13],[31,20],[30,28]], at:0.6, dur:1.5},
          {type:"pass", from:"3", to:"1", at:1.7},
          {type:"label", at:[20,35], text:"Option 2: 1 shoots"} ] },
      { title: "Step-up ball screen", note: "1 isn't open to shoot: 5 sprints up and sets a step-up screen on 1's defender · screen the back of x1 so a switch leaves the defender on the wrong side · 1 attacks to the outside · 5 rolls to the rim · 4 flashes to the free-throw line · READ 3: hit 5 on the roll or 4 at the line",
        actions: [
          {type:"screen", p:"5", to:[34,26], at:0, dur:1.0},
          {type:"dribble", p:"1", to:[[36,26.5],[40,22]], at:1.0, dur:1.2},
          {type:"cut", p:"5", to:[[31,16],[28,8]], at:1.3, dur:1.4},
          {type:"cut", p:"4", to:[[24,19]], at:1.2, dur:1.0},
          {type:"read", from:"1", to:"5"},
          {type:"read", from:"1", to:"4"},
          {type:"label", at:[38,34], text:"Option 3: roll or flash"} ] },
      { title: "High-low", note: "1 passes to 4 at the free-throw line · 5 reverse pivots and seals near the right block · READ 4: 4 passes down to 5 · 2 stays spaced in the left corner, 3 on the left wing",
        actions: [
          {type:"pass", from:"1", to:"4", at:0},
          {type:"cut", p:"5", to:[[29,8]], at:0.3, dur:0.6},
          {type:"seal", p:"5"},
          {type:"pass", from:"4", to:"5", at:1.1},
          {type:"label", at:[40,12], text:"Option 4: high-low"},
          {type:"shot", p:"5", at:1.8} ] }
    ]
  });

  // ---------- spec → frames ----------
  const off = (a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;return [+(a[0]+dx/L*k).toFixed(1),+(a[1]+dy/L*k).toFixed(1)]};
  const flatPts = pts => pts.reduce((o,p)=>o.concat(p),[]);
  function toFrames(spec){
    // players: "1".."5" offence, keys starting with X are defenders, "C" is the coach. Several players can have a ball.
    const pos={}, frames=[], balls=new Set();
    for(const [k,v] of Object.entries(spec.players)){pos[k]=v.at.slice();if(v.ball)balls.add(k)}
    const mark=(k,p)=>k==="C"?["c",p[0],p[1]]:/^X/.test(k)?["x",p[0],p[1],k.slice(1)]:["o",p[0],p[1],k];
    spec.phases.forEach((ph,pi)=>{
      const els=[];
      (spec.cones||[]).forEach(c=>els.push(["k",c[0],c[1]]));
      for(const [k,p] of Object.entries(pos)){els.push(mark(k,p));if(balls.has(k))els.push(["b",p[0]+1.6,p[1]+1.6])}
      // where each player ends this phase
      const end={};for(const k in pos)end[k]=pos[k];
      ph.actions.forEach(a=>{if(a.p&&a.to&&["cut","run","dribble","screen"].includes(a.type))end[a.p]=Array.isArray(a.to[0])?a.to[a.to.length-1]:a.to});
      const cur={};for(const k in pos)cur[k]=pos[k].slice();
      ph.actions.forEach(a=>{
        const tm=(a.at!=null||a.dur!=null)?{...(a.at!=null?{at:a.at}:{}),...(a.dur!=null?{dur:a.dur}:{})}:null;
        const T=e=>tm?[...e,tm]:e;
        if(a.type==="cut"||a.type==="run"||a.type==="dribble"){
          const pts=a.to;const s0=off(cur[a.p],pts[0],1.4);
          els.push(T([a.type==="dribble"?"d":"m",flatPts([s0,...pts])]));cur[a.p]=pts[pts.length-1].slice();
        }else if(a.type==="screen"){
          if(Array.isArray(a.to[0]))a.to=a.to[a.to.length-1];
          const s0=off(cur[a.p],a.to,1.4);els.push(T(["s",[...s0,...a.to]]));cur[a.p]=a.to.slice();
        }else if(a.type==="pass"||a.type==="read"){
          const from=cur[a.from],to=cur[a.to]; const s0=off(from,to,1.6),e0=off(to,from,1.6);
          els.push(a.type==="pass"?T(["p",[...s0,...e0]]):["op",[...s0,...e0]]);
          if(a.type==="pass"){balls.delete(a.from);balls.add(a.to)}
          if(a.label){const mx=(s0[0]+e0[0])/2,my=(s0[1]+e0[1])/2;els.push(["t",mx,my-2.2,a.label])}
        }else if(a.type==="shot"){const c=cur[a.p];els.push(T(["sh",spec.full?[c[0]+(c[0]>47?0.8:-0.8),c[1]]:[c[0],c[1]-0.8]]))}
        else if(a.type==="label"){els.push(["t",a.at[0],a.at[1],a.text])}
        else if(a.type==="seal"){const p=end[a.p];els.push(["t",p[0]-5,p[1],"SEAL"])}
      });
      for(const k in end)pos[k]=end[k].slice();
      frames.push({c:`${pi+1}. ${ph.title}: ${ph.note}`,e:els,full:!!spec.full});
    });
    return frames;
  }
  window.PLAYS = window.PLAYS || {};
  window.PLAYBOOK = window.PLAYBOOK || [];
  window.specToFrames = toFrames;
  SPECS.forEach(spec=>{
    window.PLAYS[spec.n]=toFrames(spec);
    if(spec.n==="Chin")window.PLAYS["Learning Chin"]=window.PLAYS[spec.n]; // the teaching drill uses the same diagrams
    if(!window.PLAYBOOK.some(p=>p.n===spec.n&&!p.alias)){
      window.PLAYBOOK.push({n:spec.n,sec:spec.sec,type:spec.type,call:spec.call,when:spec.when,s:spec.s,
        d:spec.phases.map(ph=>`${ph.title}: ${ph.note}`).join("|"),counters:spec.counters||"",k:spec.k||"",links:spec.links||[]});
    }
  });
})();
