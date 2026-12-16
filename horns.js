// Horns series, as taught in The Film Room's "How to Score Using the Horns Series" (https://youtu.be/Cva0AB_hPFE).
// Built with the playspec format (see playspec.js).
// Video alignment: 1 (ball) on top above the screeners · 4 and 5 at the elbows EXTENDED, out at the three-point line ·
// 2 and 3 deep in the corners. Plays are drawn to one side. Every one can be run to the other side.
(function(){
  const SECS = window.PLAYBOOK_SECTIONS = window.PLAYBOOK_SECTIONS || [];
  if(!SECS.some(s=>s.k==="horns")) SECS.splice(Math.max(SECS.length-1,0),0,{k:"horns",label:"Horns series"});

  const TOP=[25,35], L=[16,27], R=[34,27], LC=[3,4], RC=[47,4];
  const HORNS = () => ({ "1": {at:TOP, ball:true, role:"PG"}, "4": {at:L}, "5": {at:R}, "2": {at:LC}, "3": {at:RC} });
  const SETUP = "Horns: 1 (ball) on top, above the screeners. 4 and 5 at the elbows extended, out at the three-point line. 2 and 3 deep in the corners.";
  const H = [];

  window.HORNS_INTRO = {
    video: {title:"The Film Room: How to Score Using the Horns Series", url:"https://youtu.be/Cva0AB_hPFE"},
    why: [
      "It's versatile: many scoring options come out of one formation.",
      "The defence can't tell which play is coming from the line-up.",
      "It's built for teams that want to run ball screens: a screener on both sides, so 1 can pick either way.",
      "Two screeners stand wide at the three-point line and the corners are full, so the gaps to drive are big and the help has a long way to come."
    ],
    rules: [
      "Make two guard one: draw two defenders to the ball, then move it",
      "Read the screener's defender first: he sinks, so pull up or shoot the three. He hedges, so two are on the ball and you move it",
      "Then read the back two (the tag men): nobody covers the paint, hit the roller. The tag drops on the roll, throw it back to the shake",
      "Shake = the second big lifts behind the play for the throwback. Corners stay deep",
      "Twist makes a double gap: the false action first, then the real screen. Now the tags have to sort out who helps"
    ],
    order: "Teach it in this order: Roll & Shake → Twist → X-Horns → Flare → Elbow entries (Wide Pindown, Zoom) → the Twist and Flare options."
  };

  // 1. Base Horns: roll and shake
  H.push({
    n: "Horns – Roll & Shake", sec: "horns", type: "offense", call: "HORNS",
    when: "The base play. Both bigs offer a ball screen and 1 picks a side. The screener rolls and the other big shakes up behind the play. 1 reads the screener's defender first, then the two back defenders.",
    s: SETUP,
    k: "Bigs set the screens at the arc, wide apart, not at the elbows|1 picks the side: go away from where the help is|Screener rolls hard to the rim|The other big shakes: lifts behind the play into the space on top, ready to shoot|Corners stay deep, so the tag men have a long way to help",
    counters: "The screener's defender sinks (drop): 1 pulls up for the mid-range or the three|He hedges: two are on the ball, so move it to the roller or the shake|The tag man comes down to the roller: throw it back to the shake for three|Nobody covers the paint: hit 5 rolling",
    links: ["Horns Set & Counters","Pick & Roll Basics","Pick & Roll Reads vs Coverage","Screening Fundamentals"],
    players: HORNS(),
    phases: [
      { title: "Pick a side", note: "5 sets a ball screen at the arc · 1 comes off it to the right · READ the screener's defender: he sinks, pull up · he hedges, move it",
        actions: [
          {type:"screen", p:"5", to:[28.5,33], at:0, dur:0.8},
          {type:"dribble", p:"1", to:[[31,32],[37,25]], at:0.9, dur:1.4},
          {type:"label", at:[25,44], text:"Sinks: pull up · Hedges: move it"} ] },
      { title: "Roll and shake", note: "5 rolls to the rim · 4 shakes up behind the play to the top · 2 and 3 stay deep · READ the back two: nobody in the paint, hit the roller",
        actions: [
          {type:"cut", p:"5", to:[[30,20],[27,9]], at:0, dur:1.3},
          {type:"cut", p:"4", to:[[19,33],[24,37]], at:0.2, dur:1.2},
          {type:"read", from:"1", to:"5", label:"Roller"},
          {type:"read", from:"1", to:"4", label:"Shake"} ] },
      { title: "Throwback", note: "The tag man drops on the roll · 1 throws it back to 4 on the shake · 4 shoots the three",
        actions: [
          {type:"pass", from:"1", to:"4", at:0},
          {type:"shot", p:"4", at:0.8} ] }
    ]
  });

  // 2. Twist
  H.push({
    n: "Horns – Twist", sec: "horns", type: "offense", call: "HORNS TWIST",
    when: "Roll and replace, the 'yo-yo'. 1 uses the first screen and the screener rolls. The second big comes across to screen the other way and rolls, while the first big comes back up to replace. The false action creates a double gap and confuses the tags.",
    s: SETUP,
    k: "1 goes off the first screen for real, then comes back|4 does NOT shake. He comes across and sets the second ball screen|5 rolls, then comes back up to replace at the top as 4 rolls|Base Horns gives a single gap. Twist gives a double gap|The tags can't stand and watch: they have to sort out who helps and where",
    counters: "Two on the ball and the tags are confused: hit 5 on the replace for the catch-and-shoot three|The roll is left alone: hit 4|Roll and replace are both covered: skip it to the backside corner, who attacks the poor closeout|5 can't shoot: throw back to 5 anyway. His closeout is late, so 5 drives",
    links: ["Horns Set & Counters","Pick & Roll Reads vs Coverage","Screening Fundamentals"],
    players: HORNS(),
    phases: [
      { title: "First screen", note: "5 sets a ball screen · 1 goes right off it · 5 rolls to the rim",
        actions: [
          {type:"screen", p:"5", to:[28.5,33], at:0, dur:0.8},
          {type:"dribble", p:"1", to:[[31,32],[35,29]], at:0.9, dur:1.0},
          {type:"cut", p:"5", to:[[30,20],[28,11]], at:1.1, dur:1.2} ] },
      { title: "Twist: roll and replace", note: "4 comes across and sets a second ball screen · 1 comes back to the left · 4 rolls · 5 comes back up from his roll to replace at the top · READ: replace three, or the roll",
        actions: [
          {type:"screen", p:"4", to:[32,31], at:0, dur:1.0},
          {type:"dribble", p:"1", to:[[30,32.5],[22,30],[17,23]], at:1.1, dur:1.4},
          {type:"cut", p:"4", to:[[27,20],[23,9]], at:1.5, dur:1.2},
          {type:"cut", p:"5", to:[[30,20],[31,33]], at:1.2, dur:1.4},
          {type:"read", from:"1", to:"5", label:"Replace: three"},
          {type:"read", from:"1", to:"4", label:"Roll"} ] },
      { title: "Skip", note: "Roll and replace both covered: 1 skips it to 3 in the backside corner · 3 attacks the poor closeout",
        actions: [
          {type:"pass", from:"1", to:"3", at:0},
          {type:"dribble", p:"3", to:[[41,9],[33,7]], at:0.9, dur:1.0},
          {type:"shot", p:"3", at:2.0} ] }
    ]
  });

  // 2a. Twist + 45 cut
  H.push({
    n: "Horns Twist – 45 Cut", sec: "horns", type: "offense", call: "TWIST 45",
    when: "Twist option. As 1 comes off the second screen, the corner defender on the weak side is watching the ball. That corner player lifts, then cuts hard to the rim on a 45° angle for a layup or lob.",
    s: SETUP,
    k: "Lift a step toward the wing first, so the cut has an angle|Cut as 1 comes off the second screen, while the defender's eyes are on the ball|Cut hard on a 45° line straight to the rim|1 throws the lob or the bounce pass ahead of the cutter",
    counters: "The defender stays attached: run the Twist reads (replace three, roll)|The rim is crowded: 3 keeps cutting through and fills the corner",
    links: ["Horns Set & Counters","Backdoor Cuts","Cutting Series: 6 Cuts"],
    players: HORNS(),
    phases: [
      { title: "First screen", note: "5 sets a ball screen · 1 goes right · 5 rolls · 3 lifts a step from the right corner",
        actions: [
          {type:"screen", p:"5", to:[28.5,33], at:0, dur:0.8},
          {type:"dribble", p:"1", to:[[31,32],[35,29]], at:0.9, dur:1.0},
          {type:"cut", p:"5", to:[[30,20],[30,13]], at:1.1, dur:1.1},
          {type:"cut", p:"3", to:[[46,13]], at:1.2, dur:0.9} ] },
      { title: "Twist", note: "4 re-screens · 1 comes back to the left · 4 rolls · 5 replaces at the top",
        actions: [
          {type:"screen", p:"4", to:[32,31], at:0, dur:1.0},
          {type:"dribble", p:"1", to:[[30,32.5],[22,30],[18,25]], at:1.1, dur:1.3},
          {type:"cut", p:"4", to:[[25,20],[20,12]], at:1.4, dur:1.1},
          {type:"cut", p:"5", to:[[31,24],[31,33]], at:1.1, dur:1.3} ] },
      { title: "45 cut", note: "3's defender watches the ball · 3 cuts hard on a 45 to the rim · 1 hits him for the layup or lob",
        actions: [
          {type:"cut", p:"3", to:[[38,12],[28,7]], at:0, dur:1.0},
          {type:"pass", from:"1", to:"3", at:0.8},
          {type:"shot", p:"3", at:1.5} ] }
    ]
  });

  // 2c. Twist into side ball screen
  H.push({
    n: "Horns Twist – Side Ball Screen", sec: "horns", type: "offense", call: "TWIST SIDE",
    when: "Twist option for a big who isn't a shooter. 1 throws it back to 5 on the replace. 5 swings it to the wing and follows his pass into a ball screen on the cleared side, then flow.",
    s: SETUP,
    k: "Throw back to 5 at the top even if he won't shoot|5 can drive a late closeout straight away|3 lifts from the corner to the wing for the swing|5 follows the pass and screens straight away, before the defence resets|The side is clear, so 3 attacks the middle and 5 rolls",
    counters: "5's closeout is late: 5 drives|They switch the side screen: 5 seals and rolls on the smaller defender|The help comes from the top: 3 kicks to 1",
    links: ["Horns Set & Counters","Pick & Roll Basics","Pick & Roll Reads vs Coverage"],
    players: HORNS(),
    phases: [
      { title: "First screen", note: "5 sets a ball screen · 1 goes right off it · 5 rolls",
        actions: [
          {type:"screen", p:"5", to:[28.5,33], at:0, dur:0.8},
          {type:"dribble", p:"1", to:[[31,32],[35,29]], at:0.9, dur:1.0},
          {type:"cut", p:"5", to:[[30,20],[29,13]], at:1.1, dur:1.1} ] },
      { title: "Twist", note: "4 re-screens · 1 comes back to the left · 4 rolls · 5 replaces at the top",
        actions: [
          {type:"screen", p:"4", to:[32,31], at:0, dur:1.0},
          {type:"dribble", p:"1", to:[[30,32.5],[22,30],[18,26]], at:1.1, dur:1.3},
          {type:"cut", p:"4", to:[[24,19],[21,10]], at:1.4, dur:1.1},
          {type:"cut", p:"5", to:[[32,22],[31,33]], at:1.1, dur:1.3} ] },
      { title: "Throw back and swing", note: "1 throws back to 5 · 3 lifts from the right corner to the wing · 5 swings it to 3 (5 drives if his man is late)",
        actions: [
          {type:"pass", from:"1", to:"5", at:0},
          {type:"cut", p:"3", to:[[46,14],[43,24]], at:0.2, dur:1.1},
          {type:"pass", from:"5", to:"3", at:1.4} ] },
      { title: "Side ball screen", note: "5 follows his pass into a ball screen on the cleared side · 3 attacks the middle · 5 rolls · READ: roller, or kick back",
        actions: [
          {type:"screen", p:"5", to:[39.5,25.5], at:0, dur:0.9},
          {type:"dribble", p:"3", to:[[37,23],[31,17]], at:1.0, dur:1.2},
          {type:"cut", p:"5", to:[[37,15],[31,8]], at:1.3, dur:1.1},
          {type:"read", from:"3", to:"5", label:"Roller"},
          {type:"read", from:"3", to:"1"} ] }
    ]
  });

  // 3. X-Horns
  H.push({
    n: "X-Horns", sec: "horns", type: "offense", call: "X-HORNS",
    when: "Same plays, different entry. 4 and 5 start low and cross on the way up into the screening spots. Their defenders are late to their coverage, often enough to put two on the ball.",
    s: "1 on top with the ball. 4 and 5 low, either side of the lane. 2 and 3 deep in the corners.",
    k: "Bigs cross close together, so their defenders have to fight through traffic|Arrive at the arc and screen straight away. Don't stop and wait|Then run Roll & Shake or Twist exactly the same|1 attacks before the screener's defender recovers",
    counters: "The defenders switch on the cross: the smaller one is now guarding the roller|The screener's defender is late: 1 turns the corner and attacks the rim",
    links: ["Horns Set & Counters","Pick & Roll Basics","Screening Fundamentals"],
    players: { "1": {at:[25,41], ball:true, role:"PG"}, "4": {at:[19,10]}, "5": {at:[31,10]}, "2": {at:LC}, "3": {at:RC} },
    phases: [
      { title: "Cross", note: "4 and 5 cross on the way up: 4 to the right screening spot, 5 to the left · 1 dribbles to the top",
        actions: [
          {type:"cut", p:"4", to:[[24,19],[34,27]], at:0, dur:1.5},
          {type:"cut", p:"5", to:[[26,17],[16,27]], at:0, dur:1.5},
          {type:"dribble", p:"1", to:[[25,35]], at:0.4, dur:1.2} ] },
      { title: "Ball screen", note: "4 screens straight away · 1 attacks right before the defence recovers · 4 rolls · 5 shakes to the top",
        actions: [
          {type:"screen", p:"4", to:[28.5,33], at:0, dur:0.7},
          {type:"dribble", p:"1", to:[[31,32],[37,25]], at:0.8, dur:1.3},
          {type:"cut", p:"4", to:[[30,20],[27,9]], at:1.1, dur:1.2},
          {type:"cut", p:"5", to:[[19,33],[24,37]], at:1.1, dur:1.2},
          {type:"read", from:"1", to:"4", label:"Roller"},
          {type:"read", from:"1", to:"5", label:"Shake"} ] }
    ]
  });

  // 4. Horns Flare
  H.push({
    n: "Horns – Flare", sec: "horns", type: "offense", call: "HORNS FLARE",
    when: "A guard replaces one big in the screening spots. The guard sets the first ball screen, 5 flares him away, then 5 goes straight into a ball screen for 1. Different spacing, and the flare takes one tag man out of the play.",
    s: "Horns with a guard: 1 (ball) on top. 2 (guard) at the left elbow extended. 5 at the right elbow extended. 3 in the left corner, 4 in the right corner.",
    k: "2 sets a real first screen, then gets the flare|5 sets the flare screen, then goes straight into the ball screen. No pause|2 fades wide to the wing: he takes a defender away from the help|3 shakes up from the left corner behind the play for the throwback|5 can roll or pop",
    counters: "The tag man helps on the roll: throw it to 3 on the backside shake|Two on the ball and 5 pops instead of rolling: one defender is left guarding two, 5 catches and goes downhill|The flare cutter leaving empties the left side: 1 drives the double gap|2's defender cheats the flare: hit 2 for the three",
    links: ["Horns Set & Counters","Screening Fundamentals","Pick & Roll Reads vs Coverage"],
    players: { "1": {at:TOP, ball:true, role:"PG"}, "2": {at:L}, "5": {at:R}, "3": {at:LC}, "4": {at:RC} },
    phases: [
      { title: "Guard screen", note: "2 sets the first ball screen · 1 comes off it to the left",
        actions: [
          {type:"screen", p:"2", to:[21.5,33], at:0, dur:0.8},
          {type:"dribble", p:"1", to:[[19,32],[15,30]], at:0.9, dur:1.1} ] },
      { title: "Flare", note: "5 sets a flare screen for 2 · 2 fades to the right wing",
        actions: [
          {type:"screen", p:"5", to:[25,30], at:0, dur:0.8},
          {type:"cut", p:"2", to:[[29,34],[38,29],[43,22]], at:0.8, dur:1.4},
          {type:"read", from:"1", to:"2", label:"Flare three"} ] },
      { title: "Ball screen and roll", note: "5 goes straight into a ball screen for 1 · 1 comes back to the middle · 5 rolls (or pops) · 3 shakes up from the left corner · READ: roller, or the shake",
        actions: [
          {type:"screen", p:"5", to:[18,31.5], at:0, dur:0.8},
          {type:"dribble", p:"1", to:[[19,34],[27,27]], at:0.9, dur:1.3},
          {type:"cut", p:"5", to:[[22,20],[24,9]], at:1.1, dur:1.3},
          {type:"cut", p:"3", to:[[4,14],[8,24]], at:1.0, dur:1.2},
          {type:"read", from:"1", to:"5", label:"Roller"},
          {type:"read", from:"1", to:"3", label:"Shake"} ] },
      { title: "Throw to the shake", note: "The tag man helps on the roll · 1 throws to 3 on the backside shake · 3 shoots",
        actions: [
          {type:"pass", from:"1", to:"3", at:0},
          {type:"shot", p:"3", at:0.8} ] }
    ]
  });

  // 4a. Flare, flip to step-up
  H.push({
    n: "Horns Flare – Step-up Flip", sec: "horns", type: "offense", call: "FLARE FLIP",
    when: "Flare option. The flare cutter clears through to the corner and the corner player lifts. 5 shows the ball screen, then flips the angle into a step-up screen on the other side, so 1 gets downhill to the rim with a shake behind him.",
    s: "Horns with a guard: 1 (ball) on top. 2 (guard) at the left elbow extended. 5 at the right elbow extended. 3 in the left corner, 4 in the right corner.",
    k: "2 clears all the way through to the right corner|4 lifts from the right corner to the wing as 2 arrives|5 sells the first angle, then flips quickly to the other side of 1's defender|1 rejects to the step-up side and gets two feet in the paint|The shake man is ready for the kick behind the play",
    counters: "The help comes on the drive: kick it to the shake|1's defender jumps the flip: 1 goes back off the original angle|5's defender helps: 5 rolls to the open side",
    links: ["Horns Set & Counters","Pick & Roll Reads vs Coverage","Screening Fundamentals"],
    players: { "1": {at:TOP, ball:true, role:"PG"}, "2": {at:L}, "5": {at:R}, "3": {at:LC}, "4": {at:RC} },
    phases: [
      { title: "Guard screen and flare", note: "2 screens for 1, who comes left · 5 flares 2 · 2 clears through to the right corner · 4 lifts to the right wing",
        actions: [
          {type:"screen", p:"2", to:[21.5,33], at:0, dur:0.7},
          {type:"dribble", p:"1", to:[[19,32],[16,30]], at:0.8, dur:1.0},
          {type:"screen", p:"5", to:[25,30], at:0.9, dur:0.8},
          {type:"cut", p:"2", to:[[29,33],[38,24],[46,6]], at:1.6, dur:1.6},
          {type:"cut", p:"4", to:[[46,14],[43,23]], at:2.0, dur:1.1} ] },
      { title: "Flip to step-up", note: "5 shows the ball screen on the middle side, then flips to a step-up screen on the sideline side · 1 rejects to the step-up and gets downhill",
        actions: [
          {type:"screen", p:"5", to:[19.5,31], at:0, dur:0.7},
          {type:"screen", p:"5", to:[13.5,30], at:1.0, dur:0.7},
          {type:"dribble", p:"1", to:[[14,26],[17,16],[21,9]], at:1.8, dur:1.4},
          {type:"cut", p:"5", to:[[17,24],[19,17]], at:2.1, dur:1.0} ] },
      { title: "Finish or kick", note: "1 finishes at the rim · the help comes: kick to the shake behind the play, or to 3 in the left corner",
        actions: [
          {type:"shot", p:"1", at:0.2},
          {type:"read", from:"1", to:"4", label:"Shake"},
          {type:"read", from:"1", to:"3"} ] }
    ]
  });

  // 5a. Elbow entry: wide pindown
  H.push({
    n: "Horns Elbow – Wide Pindown", sec: "horns", type: "offense", call: "HORNS ELBOW",
    when: "Princeton-style pinch post entry. 1 passes to a big at the elbow instead of using a ball screen, then cuts through. On the other side, the other big sets a wide pindown for the corner shooter, who curls or flares for the shot.",
    s: SETUP,
    k: "5 catches at the elbow and faces up|1 cuts through on the ball side to clear the top|4 sets the pindown wide, near the sideline: sit on the defender's high hip|2 reads the defender: trails, so curl. Cheats under, so flare|5 passes on time, to the shooting pocket",
    counters: "2's defender trails: 2 curls to the middle for the catch and drive|2's defender goes under: 2 flares for the three|They switch: 4 seals the smaller defender and posts up",
    links: ["Horns Set & Counters","Screening Fundamentals","Elbow Screen Reads 2v2"],
    players: HORNS(),
    phases: [
      { title: "Elbow entry", note: "1 passes to 5 at the right elbow · 1 cuts through on the ball side to the right",
        actions: [
          {type:"pass", from:"1", to:"5", at:0},
          {type:"cut", p:"1", to:[[30,27],[41,15]], at:0.6, dur:1.3} ] },
      { title: "Wide pindown", note: "4 sets a wide pindown for 2 · 2 comes up off it, curl or flare · 3 holds the right corner",
        actions: [
          {type:"screen", p:"4", to:[7,13], at:0, dur:1.0},
          {type:"cut", p:"2", to:[[3,12],[8,25]], at:1.0, dur:1.1},
          {type:"read", from:"5", to:"2", label:"Curl or flare"} ] },
      { title: "Shot", note: "5 passes to 2 · 2 shoots",
        actions: [
          {type:"pass", from:"5", to:"2", at:0},
          {type:"shot", p:"2", at:0.8} ] }
    ]
  });

  // 5b. Elbow entry: Zoom
  H.push({
    n: "Horns Elbow – Zoom", sec: "horns", type: "offense", call: "HORNS ZOOM",
    when: "Elbow entry into a down screen and handoff. 1 passes to 5 at the elbow and cuts away. The corner player on 5's side comes off a down screen straight into a dribble handoff from 5, then 5 rolls.",
    s: SETUP,
    k: "1 passes to 5 and cuts away to clear the side|3 walks his defender down, then sprints up off the down screen|5 dribbles at 3 and hands it off with his body as the screen|3 turns the corner tight to 5's hip, or shoots if his man goes under|5 rolls straight after the handoff",
    counters: "3's defender goes under the handoff: 3 shoots behind 5|They switch the handoff: 5 keeps it and drives, or rolls on the smaller defender|3's defender jumps the handoff: 3 goes backdoor",
    links: ["Horns Set & Counters","Dribble Hand-off Series","Screening Fundamentals"],
    players: HORNS(),
    phases: [
      { title: "Elbow entry", note: "1 passes to 5 at the right elbow · 1 cuts away to the left wing",
        actions: [
          {type:"pass", from:"1", to:"5", at:0},
          {type:"cut", p:"1", to:[[18,33],[8,25]], at:0.6, dur:1.3} ] },
      { title: "Down screen", note: "4 comes across and down screens for 3 · 3 sprints up toward the wing · 5 dribbles at him",
        actions: [
          {type:"screen", p:"4", to:[41,12], at:0, dur:1.4},
          {type:"cut", p:"3", to:[[46,13],[42,22]], at:1.4, dur:1.0},
          {type:"dribble", p:"5", to:[[38,25]], at:1.3, dur:1.0} ] },
      { title: "Handoff", note: "5 hands it off to 3 · 3 turns the corner or shoots · 5 rolls · READ: drive, shot, or the roller",
        actions: [
          {type:"pass", from:"5", to:"3", at:0},
          {type:"dribble", p:"3", to:[[35,27],[30,18]], at:0.4, dur:1.2},
          {type:"cut", p:"5", to:[[35,16],[30,8]], at:0.7, dur:1.1},
          {type:"read", from:"3", to:"5", label:"Roller"} ] }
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
  window.PLAYBOOK_LINKS.horns = ["Horns Set & Counters","Pick & Roll Basics","Pick & Roll Reads vs Coverage","Screening Fundamentals","Elbow Screen Reads 2v2","Dribble Hand-off Series"];
})();
