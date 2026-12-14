// Horns series: one look, many actions. Built with the playspec format (see playspec.js).
// Every play starts from the same Horns alignment, so the defence can't tell what's coming:
//   1 (ball) top of the key · 4 left elbow · 5 right elbow · 2 left corner · 3 right corner
(function(){
  const SECS = window.PLAYBOOK_SECTIONS = window.PLAYBOOK_SECTIONS || [];
  if(!SECS.some(s=>s.k==="horns")) SECS.splice(Math.max(SECS.length-1,0),0,{k:"horns",label:"Horns series"});

  // Shared alignment
  const HORNS = () => ({ "1": {at:[25,32], ball:true, role:"PG"}, "4": {at:[17,19]}, "5": {at:[33,19]}, "2": {at:[3,4]}, "3": {at:[47,4]} });
  const SETUP = "Horns: 1 (ball) at the top of the key, 4 on the left elbow, 5 on the right elbow, 2 in the left corner, 3 in the right corner.";
  const H = [];

  // Intro card shown at the top of the Horns series section
  window.HORNS_INTRO = {
    video: {title:"The Film Room: How to Score Using the Horns Series", url:"https://youtu.be/Cva0AB_hPFE"},
    why: [
      "One look, many plays. Every Horns action starts from the same shape, so the defence can't load up early. The call decides what happens next.",
      "Two screeners, two sides. The ball handler can use either elbow, so the defence can't just force one way.",
      "The corners are full, so the help is far away. Corner defenders who help on the roll leave an open corner three.",
      "Bigs at the elbows are playmakers. An elbow catch opens flares, down screens, back cuts and high-low passes.",
      "The middle and the rim are empty. That leaves room for the roll, the slip and the backdoor."
    ],
    rules: [
      "Get into the shape fast: bigs sprint to the elbows, shooters stay deep in the corners",
      "Corners only leave the corner if the play tells them to",
      "Every screen: wide base, hold it, then roll, pop or slip. Never stand still",
      "First read is always the rim, then the shot, then the swing"
    ],
    order: "Teach it in this order: Pick Choice → Flare → Down → UCLA → Hand-off → Twist → Spain (Rep / Elite)."
  };

  H.push({
    n: "Horns – Pick Choice", sec: "horns", type: "offense", call: "HORNS",
    when: "The base play and the one to teach first. 1 picks either elbow screen. One big rolls and one pops, so the defence has to guard the rim and the three at the same time.",
    s: "Start from a spread look: 4 and 5 on the blocks, 2 and 3 in the corners, 1 bringing the ball up. Bigs flash to the elbows as 1 arrives.",
    k: "Bigs sprint to the elbows and are set before 1 reaches the top|1 reads the defence first and goes away from the help|Roller goes straight to the rim, hands ready|Popper lifts above the three-point line, feet set|Corners stay deep: that's what keeps the help away|1 comes off the screen shoulder to shoulder, no gap",
    counters: "They hedge hard: 5 slips early to the rim|They switch: 1 attacks the big, or 5 seals the guard|The corner defender tags the roller: kick to the corner for three|They ice the screen: 1 rejects it and goes the other way, or call Horns Twist",
    links: ["Horns Set & Counters","Pick & Roll Basics","Pick & Roll Reads vs Coverage","Screening Fundamentals"],
    players: { "1": {at:[25,42], ball:true, role:"PG"}, "4": {at:[18,8]}, "5": {at:[32,8]}, "2": {at:[3,4]}, "3": {at:[47,4]} },
    phases: [
      { title: "Into Horns", note: "1 dribbles up to the top · 4 and 5 flash from the blocks to the elbows · 2 and 3 stay deep in the corners",
        actions: [
          {type:"dribble", p:"1", to:[[25,32]], at:0, dur:1.6},
          {type:"cut", p:"4", to:[[17,19]], at:0.3, dur:1.2},
          {type:"cut", p:"5", to:[[33,19]], at:0.3, dur:1.2} ] },
      { title: "Ball screen", note: "5 steps up and screens 1's defender · 1 comes off it to the right · 5 rolls to the rim · 4 pops to the top · READ 1: hit the roller · READ 2: corner three if 3's defender helps",
        actions: [
          {type:"screen", p:"5", to:[29,29], at:0, dur:0.8},
          {type:"dribble", p:"1", to:[[32,28],[37,23]], at:0.9, dur:1.4},
          {type:"cut", p:"5", to:[[29,18],[27,9]], at:1.2, dur:1.4},
          {type:"cut", p:"4", to:[[18,26],[21,31]], at:1.0, dur:1.3},
          {type:"read", from:"1", to:"5", label:"Option 1: roller"},
          {type:"read", from:"1", to:"3"} ] },
      { title: "Pop and swing", note: "4's defender helps on the roll: 1 passes to 4 at the top · READ 3: 4 shoots, or attacks the closeout · 5 seals for the high-low",
        actions: [
          {type:"pass", from:"1", to:"4", at:0},
          {type:"cut", p:"5", to:[[23,10]], at:0.3, dur:0.8},
          {type:"seal", p:"5"},
          {type:"shot", p:"4", at:1.2},
          {type:"label", at:[12,37], text:"Option 3: popper shoots"} ] }
    ]
  });

  H.push({
    n: "Horns – Flare", sec: "horns", type: "offense", call: "HORNS FLARE",
    when: "To get your best shooter a three. 1 enters to the elbow and gets a flare screen, and the screener dives when the defence switches or goes under.",
    s: SETUP,
    k: "Entry pass to 5's outside hand, 5 catches and turns to face the rim|1 sets up the flare: step in first, then fade wide|4 screens the inside of 1's defender, with the back to the ball|1 catches with feet set and shoots|4 dives hard after the screen, hands up",
    counters: "They switch the flare: 4 dives, 5 hits 4 high-low|1's defender cheats over the screen: 1 curls back to the rim|They deny the elbow entry: 5 goes backdoor, or run Horns Pick Choice",
    links: ["Horns Set & Counters","Screening Fundamentals","Elbow Screen Reads 2v2","High-Low Entry 2v2"],
    players: HORNS(),
    phases: [
      { title: "Elbow entry", note: "1 passes to 5 on the right elbow · 5 catches and faces the rim",
        actions: [
          {type:"pass", from:"1", to:"5", at:0.2} ] },
      { title: "Flare screen", note: "4 steps up and sets a flare screen on 1's defender · 1 fades to the left wing · 4 dives to the rim · READ 1: flare three · READ 2: screener dives",
        actions: [
          {type:"screen", p:"4", to:[20,28], at:0, dur:0.8},
          {type:"cut", p:"1", to:[[22,34],[13,31],[7,25]], at:0.7, dur:1.4},
          {type:"cut", p:"4", to:[[21,17],[22,9]], at:1.5, dur:1.1},
          {type:"read", from:"5", to:"1", label:"Option 1: flare three"},
          {type:"read", from:"5", to:"4", label:"Option 2: dive"} ] },
      { title: "Shoot", note: "5 skips it to 1 on the left wing · 1 shoots",
        actions: [
          {type:"pass", from:"5", to:"1", at:0},
          {type:"shot", p:"1", at:0.8} ] }
    ]
  });

  H.push({
    n: "Horns – Down", sec: "horns", type: "offense", call: "HORNS DOWN",
    when: "Gets a corner shooter a catch on the move. The screener is left with a mismatch inside, which sets up a post feed.",
    s: SETUP,
    k: "4 catches at the elbow and faces up, and is a threat to shoot or drive|3 walks the defender down, then sprints up off the screen|5 screens the defender, not a spot: hit them, hold it|Screener seals straight after the screen. The second option is usually open|1 fills the left slot to keep the floor balanced",
    counters: "3's defender trails over the screen: 3 curls to the rim|They go under the screen: 3 shoots or pops wider|They switch the down screen: 5 seals the smaller defender, post feed",
    links: ["Horns Set & Counters","Screening Fundamentals","Post Seal & Duck-in","High-Low Entry 2v2"],
    players: HORNS(),
    phases: [
      { title: "Elbow entry", note: "1 passes to 4 on the left elbow · 1 slides to the left slot",
        actions: [
          {type:"pass", from:"1", to:"4", at:0},
          {type:"cut", p:"1", to:[[13,30]], at:0.6, dur:1.0} ] },
      { title: "Down screen", note: "5 sets a down screen for 3 · 3 sprints up off it to the right wing · READ 1: 4 hits 3 for the shot",
        actions: [
          {type:"screen", p:"5", to:[42,11], at:0, dur:0.9},
          {type:"cut", p:"3", to:[[46,12],[42,24]], at:0.9, dur:1.2},
          {type:"read", from:"4", to:"3", label:"Option 1: catch and shoot"} ] },
      { title: "Seal and feed", note: "4 passes to 3 · 5 seals on the right block · READ 2: 3 feeds the post, or 4 drops it in high-low",
        actions: [
          {type:"pass", from:"4", to:"3", at:0},
          {type:"cut", p:"5", to:[[33,9]], at:0.3, dur:0.7},
          {type:"seal", p:"5"},
          {type:"pass", from:"3", to:"5", at:1.3},
          {type:"shot", p:"5", at:2.0},
          {type:"label", at:[37,16], text:"Option 2: post feed"} ] }
    ]
  });

  H.push({
    n: "Horns – UCLA", sec: "horns", type: "offense", call: "HORNS UCLA",
    when: "Punishes a guard defender who watches the ball. 1 enters to the elbow and cuts off a back screen to the rim. The screener then pops to the top for the next action.",
    s: SETUP,
    k: "Pass and cut straight away. The cut is open in the first second|1 sets up the cut: step left, then cut hard off 5's shoulder|5 holds the back screen still (no moving screens), then pops to the top|4 hits 1 with a bounce or lob pass ahead of the cut|If nothing is open, 1 posts up small on the right block",
    counters: "They switch the back screen: 1 seals the big on the block|1's defender jumps under: 1 cuts over the top to the elbow, catch and shoot|The pop is denied: 4 dribbles at 5 for a hand-off",
    links: ["Horns Set & Counters","Cutting Series: 6 Cuts","Backdoor Cuts","Screening Fundamentals"],
    players: HORNS(),
    phases: [
      { title: "Elbow entry", note: "1 passes to 4 on the left elbow · 1 takes one jab step to the left to set up the cut",
        actions: [
          {type:"pass", from:"1", to:"4", at:0},
          {type:"cut", p:"1", to:[[22,31]], at:0.6, dur:0.6} ] },
      { title: "UCLA cut", note: "5 sets a back screen at the right elbow · 1 cuts off 5's shoulder to the rim · READ 1: 4 hits 1 for the layup",
        actions: [
          {type:"screen", p:"5", to:[30,24], at:0, dur:0.6},
          {type:"cut", p:"1", to:[[28,25],[29,17],[28,9]], at:0.7, dur:1.3},
          {type:"read", from:"4", to:"1", label:"Option 1: UCLA layup"} ] },
      { title: "Pop and post", note: "5 pops to the top · 4 passes to 5 · 1 seals small on the right block · READ 2: 5 feeds 1, or 5 shoots / attacks",
        actions: [
          {type:"cut", p:"5", to:[[26,31]], at:0, dur:1.0},
          {type:"cut", p:"1", to:[[32,9]], at:0.3, dur:0.6},
          {type:"pass", from:"4", to:"5", at:1.1},
          {type:"seal", p:"1"},
          {type:"read", from:"5", to:"1", label:"Option 2: post up"} ] }
    ]
  });

  H.push({
    n: "Horns – Hand-off", sec: "horns", type: "offense", call: "HORNS GET",
    when: "When they deny ball screens or switch everything. The big dribbles to a wing for a hand-off, then rolls. Backdoor is built in for an overplaying defender.",
    s: SETUP,
    k: "1 enters to 5 and cuts away to the left slot to clear the side|3 lifts up from the corner and waits. Time it with 5's dribble|5 hands it off with the body as the screen, then rolls straight to the rim|3 turns the corner tight to 5's hip and attacks downhill|4 stays at the left elbow for the high-low, 2 spaced in the corner",
    counters: "3's defender jumps the hand-off: 3 goes backdoor, 5 bounce passes|3's defender goes under: 3 pulls up for the shot behind 5|They switch: 5 keeps it and drives (turn-down), or rolls on the smaller player",
    links: ["Horns Set & Counters","Dribble Hand-off Series","Backdoor Cuts","Pick & Roll Basics"],
    players: HORNS(),
    phases: [
      { title: "Entry and clear", note: "1 passes to 5 on the right elbow · 1 cuts away to the left slot",
        actions: [
          {type:"pass", from:"1", to:"5", at:0},
          {type:"cut", p:"1", to:[[14,31]], at:0.6, dur:1.2} ] },
      { title: "Hand-off", note: "5 dribbles at the right wing · 3 lifts from the corner · 5 hands it to 3 · 3 attacks the middle · 5 rolls · READ 1: 3 drives or pulls up · READ 2: hit 5 rolling",
        actions: [
          {type:"dribble", p:"5", to:[[39,22]], at:0, dur:1.1},
          {type:"cut", p:"3", to:[[46,14],[43,23]], at:0, dur:1.2},
          {type:"pass", from:"5", to:"3", at:1.3},
          {type:"dribble", p:"3", to:[[38,27],[30,24]], at:1.6, dur:1.3},
          {type:"cut", p:"5", to:[[34,15],[29,8]], at:1.8, dur:1.2},
          {type:"read", from:"3", to:"5", label:"Option 2: roller"} ] },
      { title: "High-low or kick", note: "The help comes from 4's man: 3 hits 4 at the elbow · 4 drops it to 5 high-low · or 3 kicks to 2 in the left corner",
        actions: [
          {type:"pass", from:"3", to:"4", at:0},
          {type:"seal", p:"5"},
          {type:"pass", from:"4", to:"5", at:0.9},
          {type:"shot", p:"5", at:1.6},
          {type:"read", from:"3", to:"2"} ] }
    ]
  });

  H.push({
    n: "Horns – Twist", sec: "horns", type: "offense", call: "HORNS TWIST",
    when: "Beats teams that ice or hedge the first ball screen. The second big re-screens the other way, so 1 gets downhill to the open side of the floor.",
    s: SETUP,
    k: "1 goes at the first screen like it's real, then pulls it back|5 rolls through and clears to the right short corner|4 sprints over to re-screen, facing the sideline 1 is going back to|1 comes off tight and attacks downhill, the defence is now turned around|4 rolls to the rim. Read the roll first, then the kick",
    counters: "They switch both screens: 4 rolls on the smaller defender|The help leaves the left corner: 1 kicks to 2|The help leaves the short corner: 1 dumps it off to 5",
    links: ["Horns Set & Counters","Pick & Roll Reads vs Coverage","Screening Fundamentals"],
    players: HORNS(),
    phases: [
      { title: "First screen", note: "5 sets a ball screen · 1 dribbles right off it · the defence ices it, so 5 rolls through to the right short corner",
        actions: [
          {type:"screen", p:"5", to:[29,29], at:0, dur:0.8},
          {type:"dribble", p:"1", to:[[32,28],[35,26]], at:0.9, dur:1.0},
          {type:"cut", p:"5", to:[[32,15],[41,9]], at:1.2, dur:1.4} ] },
      { title: "Twist re-screen", note: "4 sprints over and re-screens the other way · 1 rejects back to the left and attacks downhill · 4 rolls · READ 1: roller · READ 2: kick to 2 in the corner · READ 3: dump-off to 5",
        actions: [
          {type:"screen", p:"4", to:[31,28], at:0, dur:1.0},
          {type:"dribble", p:"1", to:[[29,30],[22,26],[17,19]], at:1.1, dur:1.4},
          {type:"cut", p:"4", to:[[30,19],[27,9]], at:1.4, dur:1.3},
          {type:"read", from:"1", to:"4", label:"Option 1: roller"},
          {type:"read", from:"1", to:"2"},
          {type:"read", from:"1", to:"5"} ] },
      { title: "Finish", note: "4 is covered and 2's defender stays home: 1 keeps going and finishes, or pulls up at the elbow",
        actions: [
          {type:"dribble", p:"1", to:[[19,10]], at:0, dur:0.9},
          {type:"shot", p:"1", at:1.0} ] }
    ]
  });

  H.push({
    n: "Horns – Spain", sec: "horns", type: "offense", call: "HORNS SPAIN",
    when: "Rep / Elite. Use it against drop coverage. A back screen on the roller's defender frees the roll, and the back-screener pops for three.",
    s: SETUP + " 4 needs to be a shooter.",
    k: "Timing is everything: 4 screens the roller's defender just as 5 starts the roll|4 back-screens with a wide base and their back to the rim, then pops straight to the top|5 rolls hard into the space 4 creates, with hands up for the lob|1 must get two feet into the paint to collapse the defence|Corners stay deep. Their defenders are the ones who have to help",
    counters: "They switch the Spain screen: 4 slips to the rim|Both defenders stay with 5: 4 is open at the top for three|The corner helps: kick to the corner",
    links: ["Horns Set & Counters","Pick & Roll Reads vs Coverage","Screening Fundamentals"],
    players: HORNS(),
    phases: [
      { title: "Ball screen", note: "5 sets a ball screen · 1 comes off it to the right · 5 rolls into the lane · 4 drops into the lane behind 5",
        actions: [
          {type:"screen", p:"5", to:[29,29], at:0, dur:0.8},
          {type:"dribble", p:"1", to:[[32,28],[36,22]], at:0.9, dur:1.4},
          {type:"cut", p:"5", to:[[29,19]], at:1.2, dur:0.8},
          {type:"cut", p:"4", to:[[22,16]], at:0.8, dur:1.2} ] },
      { title: "Spain back screen", note: "4 back-screens 5's defender · 5 rolls to the rim · 4 pops to the top · READ 1: lob or bounce to 5 · READ 2: 4 for three",
        actions: [
          {type:"screen", p:"4", to:[26,15], at:0, dur:0.6},
          {type:"cut", p:"5", to:[[27,8]], at:0.6, dur:0.9},
          {type:"cut", p:"4", to:[[23,23],[24,31]], at:1.0, dur:1.2},
          {type:"read", from:"1", to:"5", label:"Option 1: roll"},
          {type:"read", from:"1", to:"4", label:"Option 2: pop"} ] },
      { title: "Pop", note: "The defence collapses on 5: 1 passes to 4 at the top · 4 shoots",
        actions: [
          {type:"pass", from:"1", to:"4", at:0},
          {type:"shot", p:"4", at:0.8} ] }
    ]
  });

  // register (same as playspec.js)
  window.PLAY_SPECS = window.PLAY_SPECS || [];
  window.PLAYS = window.PLAYS || {};
  window.PLAYBOOK = window.PLAYBOOK || [];
  const toFrames = window.specToFrames;
  H.forEach(spec=>{
    window.PLAY_SPECS.push(spec);
    if(toFrames) window.PLAYS[spec.n]=toFrames(spec);
    window.PLAYBOOK.push({n:spec.n,sec:spec.sec,type:spec.type,call:spec.call,when:spec.when,s:spec.s,
      d:spec.phases.map(ph=>`${ph.title}: ${ph.note}`).join("|"),counters:spec.counters||"",k:spec.k||"",links:spec.links||[]});
  });
  window.PLAYBOOK_LINKS = window.PLAYBOOK_LINKS || {};
  window.PLAYBOOK_LINKS.horns = ["Horns Set & Counters","Pick & Roll Basics","Pick & Roll Reads vs Coverage","Screening Fundamentals","Elbow Screen Reads 2v2","High-Low Entry 2v2"];
})();
