// Jr. NBA YouTube library (youtube.com/@jrnba/playlists), listed Dec 2026.
// Format: "## playlist title|playlist id|section", then "num<TAB>video id<TAB>title<TAB>duration".
// A video sits under the first playlist that has it; "also: n n" adds earlier videos to that playlist.
// "P plan title|playlist id|n n n" = a practice plan, videos in order.
(function(){
const RAW = String.raw`
## Jr. NBA Curriculum - New Videos 2026|PLPqEdpceg4hQ|Curriculum games
1	iEzLOIeELDU	1 on 1 Dribble Duel	1:30
2	3iLRMpIN8cA	Animal Layups	1:14
3	k-XbM3lL_4k	3 on 1 Transition	1:08
4	AdxvEiwWces	King's Court	57
5	E9aLIwi1N-A	Power Burst	52
6	9BFe2u78TrE	Keep Away Game	1:28
7	NTBbx3hGrn4	2 on 2 Around the Cone	59
8	h4av9NROvg8	Full Court 2 on 2	1:01
9	UrlIXetACJg	Circle Trap 3 on 3	1:42
10	Yns3vtvTUDM	Get Open 1 on 1	47
## Blue Warm-Up (Ages 12-18)|PLmPIogZWH3R4KtXfIwc_htCqg5LegfGhs|Warm-ups
11	fV0UEY0v-zQ	Low Plank with Leg Lift	18
12	hQMBGQ8F1vw	Straight Leg March	18
13	j1RqebaRRoc	Carioca	15
14	WCeq2RqUyEs	Repeated Forward Jumps	13
15	pP0CLXJk4KQ	Skater Jumps	20
16	HNUIn5ckRK8	Single Leg Heel Raise (L + R)	17
17	1D9BKpL8Ap0	Skip	14
18	FQEnPzE2lSg	Forward Run with Dribble + 3- or 5-Step Accel	17
19	HnCEo365xTQ	180-Degree Jumps	16
20	tRBlyW2PvgE	Bridge Walk	24
## Orange Warm-Up (Ages 12-18)|PLmPIogZWH3R7-5br6fARq3cvYOocyMyEO|Warm-ups
21	RhLTGRQS-6A	Double Leg Bridge Hold	15
22	n5bfrsIS7xI	Double Leg Heel Raise	18
23	xBN1BD6EkR0	25% + 75% Vertical Jumps	20
24	PyemocnNNDo	Forward Run with Dribble + 45-Degree Cuts	24
25	tio1lxT6btM	Forward Run with Dribble + Jump Stop	14
26	IZOr_KlbdJ4	Lateral Leg Swings (L + R)	17
27	NtefAjTKCVw	Leg Cradle	19
28	r-hxwV2lAPw	Side Shuffle	17
29	hlFsaJbC1Co	Side Plank with Arm Lift (L + R)	17
30	xJtMbq9GTHg	Single Leg Hops (L + R)	17
## Youth Warm-Up (Ages 9-11)|PLmPIogZWH3R4Gxbm_jw5pLKljfJ5gE5jr|Warm-ups
31	RkcUjzd4M7Q	Balanced Basketball Passing	30
32	PuS_5iDVMA0	Sprint-Shuffle-Dribble Relay	1:06
33	1b2BtoW0Ouo	Hop Scotch	37
## Youth Warm-Up (8 and Under)|PLmPIogZWH3R7FaBi8v9lLBLdMSCgqZ6lm|Warm-ups
34	zGd3FEuPtxY	Mirror Game	41
35	X0ofzWjoJbk	Dribble Freeze Tag	1:00
36	1and9mtxngo	Hoop Hop	1:07
## New Dribbling Games|PLmPIogZWH3R4K2CoI8acW4qXPQXqeseEQ|Curriculum games
37	9zal_nMzXVA	Partner Cone Battles	1:06
38	z5OQhUwEh7Q	Shield Tag	1:04
39	rqmPWb2F8lM	Distracted Dribbling	1:10
40	VcT-HjMfrXY	Breakout Dribble Game	1:04
41	vEpK0T63zKE	NBA Tag	1:15
42	x6C3_7aPjaw	Gauntlet Dribbling	1:17
43	vJunulk4GcY	Rooted 1 on 1	1:06
44	9-auxwTfBsQ	Line Battles	1:36
45	SykNMCaPh3I	The Chase Game	1:25
## New Shooting Games|PLmPIogZWH3R7oeyqq8Nsg0CRoCQibQEC7|Curriculum games
46	yxDn6JL9E6I	Transition Decision Shooting	59
47	D6-VYoeQUns	Screening Reaction Bursts	1:51
48	1Y1mCCSE_Sc	Shoot and Follow	1:09
49	gCaIutw4r1g	Triangle Decision Shooting	1:12
50	1KTG-xo4pX4	Chaos Layups	1:15
51	KHRx6Vi76WE	2 on 1 Shooting	1:15
52	sPt0MuF30cg	Pick Your Shot Game	1:21
53	XrLCi6QWQM4	Shooting Ladders	1:10
54	ct-MSX3lTrc	Circle Reads	2:03
## Small-Sided Games|PLmPIogZWH3R5G6A42vRohjZQpNQ3k2TPK|Curriculum games
55	fg_Q4l8KiQs	Coach Assisted 2 on 2	1:20
56	4lagVM2S1W0	Rock Paper Scissors Game	1:18
57	Kbc15O_ODTo	Pound Pass 1 on 1	1:06
58	hqpRuNOXLvY	Half Court 1 on 1 + 1	1:09
59	dFbxRQf7H0w	3 on 3 Deny	54
60	e8p9cQSqDas	5 on 1 Build Up	1:26
61	yRO7RlA8Bjw	2 on 1 Bunch Spacing	1:21
62	WeLPC8gxftQ	Get Open 1 on 1 + 1	1:20
63	gDR04sIk6bA	Defense Wins Championships	1:19
64	39RF_pIsKqw	Scramble Game	1:27
65	qls-DL1PlnU	2 on 2 Surprise	1:20
66	AqstP4D2HZA	3 on 3 No Dribble	1:17
67	Qco27c5_wQc	Dunker Spot 2 on 1	1:10
## NEW Curriculum Games and Activities|PLmPIogZWH3R7IfN6SvyvJ76DW0pQX-aGu|Curriculum games
68	Ku6P-C67kKo	5 Pass Knockout	1:11
69	_qeNuKke878	Full Court Transition Outnumbered Game	1:06
70	gJPmz_lH3Ms	3 on 1 Drive and Kick Reaction	1:37
71	ZzaEd4tfYBs	Kick Pass Drill	1:36
72	6xzsNs4Sky0	Wing Open and Decide	1:57
73	_STO-KkjMXg	Pass Under Pressure Game	1:02
also: 45 67 44 53 43 52 66 42 65 51 64 50 63 49 48 62 61 41 47 59 60 40 58 39 57 46 55 56 38 37 54
## Life Skills|PLmPIogZWH3R5Z1XK6_ap0jNyoG3kAkpKw|Life skills & values
74	Q_yeZqUFDKM	Accountability	3:44
75	PSA4QbB6EEQ	Overcoming Worst Career Moment	2:23
76	nBAZyJvUxG4	Advice For Younger Self	1:33
77	Qtob8d2bJYA	Dealing with Stress	2:50
78	eDac2RkTTmA	Staying Motivated	1:38
79	Pr_7kbjQqSs	Pro Athletes Mental Health	2:20
80	13IzpFB6O-M	Mental Preparation	2:30
81	_MYc2d7oayw	Importance of Academics	6
82	zOh4iIs99NU	Being More Than An Athlete	11
83	uBo5B8eeeKc	Preparation	6
84	wWl_ACH_rjM	Being Who You Are	19
85	Y4ymqJeeqzE	Teamwork	14
86	dSay4JAFPhw	Doing The Right Thing	13
87	ZTmk_XOys_I	Being Respectful	52
## Values|PLmPIogZWH3R6z1u7VCLe_MtfEbEq25FC0|Life skills & values
88	ku9YjUFjS-o	Setting Goals	1:06
89	lSvhwKuaP0s	Have Fun	2:05
90	Kayn6quF9Rw	Sportsmanship	41
91	avYK2L2F4ik	Confidence	1:40
92	35Hb3gQo4MM	Teamwork	1:57
93	0bwoh_IT8hM	Leadership	1:09
94	Isqu8qQLxsY	General Martin E. Dempsey Discusses Leadership	1:29
95	Q7JvZaEW-pc	Leadership During Challenging Times with General Martin Dempsey	13:57
96	7OyGkVYLzkY	Playing Positions	51
97	hk0s5T6w5Fg	Healthy Relationships	1:20
98	T-x0pWTctJo	Respect: Refs	2:46
99	VW5K6v4Mp8M	Rest	1:12
100	L25dQ3Q3WDs	Respect: Opponents	2:32
101	ifDz1Q9auUw	Respect: Refs (short)	52
102	LLZXowXUNiY	Nutrition	2:04
103	1vz_O4twZmI	Respect: Refs (2)	1:26
104	bRiWRJCobJA	Karen Aston Talks about Mentoring Younger Coaches	2:38
## Warm-Up & Injury Prevention|PLmPIogZWH3R6vuhXF-mqNeK9Sc5GikKkv|Warm-ups
105	c5JKVlY54nE	Quick Feet	2:43
106	71Mwch0hJXg	Run To That Line Drill	2:31
107	GGGFiAlZDVg	2-Foot Hop	2:05
108	ClqdnsjSXOU	Ankling	2:20
109	fUeOeZF09JQ	Bent Knee Side Plank	2:35
110	b8kLSoqCKtU	Carioca	2:00
111	Tw78SXrRUrM	Forward Walking Lunge	2:25
112	Uo1RgY489bc	Lateral Squat Hold	2:38
113	89sNU6fyftI	Pogo Jumps	1:37
114	JGCowXJefSY	Split Squat Hold	2:54
115	IV4eYvcN5rg	Stand To Athletic Positioning	2:00
116	ANqEBhDgzZ8	Stationary A-Skip	2:35
117	6LXKDLfDOiU	The Bear Hold	2:36
118	qbygSgSjc_0	Hip Hinge	1:59
119	5ibeG6hY38s	Vertical Jump To Stick	2:32
120	OaHOXpct4O8	The Escape Game	3:42
121	rppJ5Lw1qSU	Knee Hugs	4:22
122	GDP5sEigV2M	The Walking Hamstring Stretch	2:14
123	FX53eXuO-e4	Walking Kicks	1:57
124	ao0pqMgw0TQ	The Walking Quad Stretch	2:22
## Teaching the Fundamentals|PLmPIogZWH3R4-zzK6k3ZpL-Sz-IL_m9yV|Teaching the fundamentals
125	LY31S_8yyOA	Fundamentals Of The Retreat Dribble	1:28
126	BnvGa0I8bMc	Fundamentals of Dribbling	2:42
127	HDHFyQ0DwS4	Fundamentals Of The Pull-Back Dribble	59
128	OQWe-Y4zwEg	Fundamentals Of The In & Out Crossover	2:12
129	BSxa28H3uz0	Fundamentals Of The Between Cross Dribble	1:04
130	lnuZNZPDvaY	Fundamentals Of The Free Throw	1:18
131	Uv323KLwytA	Fundamentals Of The Shot Fake	1:12
132	t7ciq_x4138	Fundamentals Of Shooting	3:15
133	TlOwO09gzpI	Fundamentals Of The Drop-Step Layup	1:30
134	4tdZeJcyXf0	Fundamentals Of The Drop-Step Layup With A Defender	1:11
135	UW8Wl7K5HDA	Fundamentals Of The Euro-Step	1:00
136	h-FP8ieKi7U	Fundamentals Of The Up & Under	1:21
137	3noGvqHdoRE	Fundamentals of Lay-Ups	2:37
138	EHVzpuxqLzs	Fundamentals Of The Out Cut	59
139	r_4YC3Q0alY	Fundamentals Of The Pass Fake	2:15
140	N6YwYTbhW5Q	Fundamentals Of The Backdoor Pass	2:28
141	I9pVT325pZA	Fundamentals Of The High Low Pass	2:13
142	BKMSf3QVvAk	Fundamentals Of The Kick Pass	1:10
143	JndCv19ElA0	Fundamentals Of The Shovel Pass	51
144	hI8YgpYn9hM	Fundamentals Of Tag & Pursue	2:23
145	WM90iRaOZ3w	Fundamentals Of The Jab Step	3:33
146	SXYIYWHOPzI	Fundamentals Of The V-Cut	59
147	k9GckaZVJj8	Fundamentals Of The Backdoor Cut	2:58
148	kWEiiUfGqYM	Fundamentals Of The Curl Cut	2:23
149	NC3jy-pb4Jg	Fundamentals Of The Screen	1:41
150	Ruce8Fb7zTY	Fundamentals Of Setting Up A Screen	1:15
151	AOCcfhpcub0	Fundamentals Of The Drive & Kick	55
152	QI1WtMzH1LY	Fundamentals Of Receiving The Outlet Pass	1:01
153	mlJme6vQxVw	Fundamentals Of Post Spacing On A Drive	4:04
154	Cvl980x11Jk	Fundamentals Of The Post Up	4:24
155	S8Axex3GLoA	Fundamentals Of Filling The Corner	7:03
156	e2EX9m9RO4k	Fundamentals Of "If Fronted, Flash"	2:31
157	M9Acu3IlURQ	Fundamentals of a 2 on 1 Fast Break	2:40
158	nN7M6ewFqJg	Fundamentals Of Denying The Pass	3:10
159	F2VtSj7YZQI	Fundamentals Of Jumping To The Ball	4:35
160	iEEiFzzNMgI	Fundamentals Of Stunt & Recover	2:21
161	nOwQXU7IHZg	Fundamentals Of The Closeout	1:09
162	tRDYAjN1enQ	Fundamentals Of Defending A 2-On-1	1:11
163	KJM9701zZaU	Fundamentals Of Help The Helper	1:26
164	4A6KqSJX8Ek	Fundamentals of A Defensive Stance	1:16
165	H-EzioX1c7k	Fundamentals Of Warming-Up	1:24
## Respect the Game|PLmPIogZWH3R41g0Odz1gsrVAhGft1tchB|Life skills & values
166	KETTu_hX7iE	Ask a Referee with Gary Zielinski	12:33
167	JJ_41atzdPM	Gameday with NBA Referees	3:43
168	4ue49tAFlF0	NBA G League First All-Female Officiating Crew	2:42
also: 98 103 100 97 92 90
## Youth Basketball Guidelines|PLmPIogZWH3R46qQUyCnXXpOEEo6zIEeTt|Life skills & values
169	xJM60sVEe-E	Youth Basketball Guidelines	1:46
170	1q5eJ0YjBEU	Youth Basketball Guidelines Overview	2:32
171	Eq_Uoj2wRGA	Benefits Of A Multi-Sport Approach	3:24
172	qyrLAHE3PSo	Proper Rest and Recovery For Young Athletes	1:28
also: 99
## At-Home Full Workouts|PLmPIogZWH3R7a7z-KTc5ebKiFFaXVZQn0|At home
173	m2rEWq6O3d0	At Home Workout with Lexie Brown	24:43
174	_FwW2lWZKDc	At Home Workout with Skylar Diggins-Smith and Lethal Shooter	15:58
175	dX6lZ0hKT8o	At Home Workout with Bruce Bowen	23:50
176	-6E2PWQnKvg	At Home Workout with Overtime Larry	23:06
177	nxmhz4UpGTA	At Home Workout with Langston Galloway	24:02
178	tcQj94fAxww	At Home Workout with Wendell Carter Jr. and Jeremiah Boswell	16:39
179	fRo5CFjdod4	At Home Workout with Jamal Murray	21:53
180	xAKbn-QMMmM	At Home Workout with Rachel DeMita & Jeremiah Boswell	24:42
181	rNutR-GI5xg	At Home Workout With Michael Carter-Williams & Jordan Lawley	21:02
182	UOVoJ0s8C8s	At Home Workout with Malik Beasley	17:55
183	P4z7JIQAcIA	Workout Circuit with Jerome Williams	14:05
## Mojo Resources (games)|PLmPIogZWH3R7V2ZJLwYY8H_7-jKpuHZgx|Mojo games
184	5-k6e2yPpOM	Land, Air, Sea	1:40
185	8rS7nP_Npgg	Construction Site	1:14
186	g60WxLC82X0	Mascot Tag	1:32
187	ftpd36P1Whw	Hungry Hungry Caterpillar	1:19
188	Sv_5k2tMcuU	Rebound Relay	1:16
189	Ftj7lAdgY1k	7 Spot Shooting	1:08
190	w0O3hZ2jn0I	Keep Away	1:14
191	HiYPbqKyeLs	Circle Passing	1:31
192	TddSKprO4FA	Quick Draw	1:23
193	Mag3MPGxTlM	Dean Smith	1:15
194	lPxJjGwYDdI	Pattern Dribbling	1:14
195	x3F_wmmwlm0	Red Light Green Light	1:08
196	P5mZCEnsS78	Detective Pikachu	1:08
197	FNeIL1P2a3U	Tunnel Ball	1:39
198	amBnTI93d2c	More To Score	1:07
199	CTDlN3gh4IE	Hit the Cone	1:08
200	b1HjvO-50ws	Basketball Tennis	1:10
201	POwKicvOggw	Closing Time	1:15
202	sznqEOBupHc	Good Shot, Great Shot	1:21
203	GPRhiN-VT58	Surprise Party	1:03
204	DGzZczTU2GA	1 on 1	1:06
205	WI6npDi-fhQ	One Up	1:29
206	nJaZ1p4a4ys	Buzzer Beater	1:04
207	Dk54gSTYHPA	Perfect Possession	1:11
208	QoJKn_md5FU	Tic-Tac-Toe	1:14
209	7isIVXwbn3Y	Champions and Challengers	56
210	U9S9yLztuAc	Frequent Flyers	1:09
211	za6jmE-G-l0	Up and Back	1:04
212	4jhSTIxDiUY	Stunt Drivers	1:01
213	poi-aekUi6M	Alley Hoops	1:10
214	IpnMNqJ5diA	Jailbreak	1:02
215	0OXOIgfAK-8	Wrap Battle	58
216	SlY11yLfJL8	The Weave	1:15
217	XmIRj9EW9EE	4 Corners	1:15
218	gKTddWDko44	3 on 2	1:14
219	Z3KoIkywUEI	Full Court Shooting	1:31
220	Bna4Ned39lI	Staying Power	1:27
221	ax0o5yZkQ5A	Shield-Steal	1:07
222	8PEb7HMJbj0	Scoring Duos	1:01
223	NzrCO5SISn4	Team Shield-Steal	1:11
224	ZGKJliN0BAM	Minute to Win It	1:18
225	w7CiPJgVqtM	Switch Up	1:20
226	qrk2NQtVpzU	Cross the River	1:15
227	5EUy33C1tM8	Roadrunner	1:07
228	H_RY_RrYdX4	Diamond Passing	1:01
229	Y7Bnc3T-S8o	Dribble Knockout	1:02
230	Tk5QfOKGeIo	Team Dribble Knockout	1:05
231	p860HHPmmZs	Endzone	1:14
232	0H768VBSdmU	Half-Court 2 on 2	1:15
233	g7kyJZOLEf8	The Gauntlet	1:32
234	VRGavwUFlJc	Make It, Take It	1:17
235	IizOFVB2kmA	Musical Basketballs	1:19
236	89PdzbwKCVg	Freeze Tag	1:19
237	cAXnrqB9pSU	Snake	1:13
238	d1tTFbemxSQ	Shadow Dribbling	1:05
239	dILJPoK7Uqw	Flying Numbers	1:00
240	k9DtRH442uA	Pass the Rock	1:06
241	Z8AG2IDRIUI	Baseketball	1:18
242	Z-SbJIJAFOE	Free Throw Golf	1:11
243	2V0QrZMzsKo	Pac-Man	1:21
244	ZYKoCcL_QhI	Duck Tails	1:10
245	uD9Lbag_z_0	Sharks and Minnows	1:11
246	5T6LK1Sq7B8	Globetrotters	1:05
247	zkGj5YlVBDs	Space Treasure	1:31
248	XZ2gfk8hAa0	The Floor is Lava	1:18
249	L0H9pm9QQ1g	Island Hopping	1:22
250	wnR_v_lL2pQ	Name Game	1:13
251	DAjPcYxPPBg	Dynamic Warmup	1:09
252	smbRdFDwcII	Scrimmage	2:27
253	O3QVJRK0vMU	Criss Cross	1:31
254	Q-vNOJcJ6WA	Shadow Dribbling 1	1:05
255	7PVlahzbgBw	Gates Dribbling	1:06
256	-hUHl2TaSSs	Gates Passing	1:04
257	CWJHIYYnXA4	Rock Paper Scissors	48
258	hQ3henlWoXg	Pop-a-Shot	1:05
259	Rh_xqX1lwgI	Ping Pong Passing	55
260	RJAoLPlLMzg	Up in the Air	48
261	1B_W13PVhqM	Bank On It	1:00
262	OE__BHUC8pw	2 on 1	56
## Coaches Corner Podcast: Season 3|PLmPIogZWH3R4-blOcJGBgs4fA4VkN4F3e|Coaches Corner podcast
263	YnAe4V1lnFM	S3 E1: NBA African American Pioneers	40:50
264	oZpoAl1sJ8U	S3 E2: March Madness Memories	29:18
265	TU4DI-mbJEo	S3 E3: WNBA Draft Edition	31:03
266	UXguJ2dwjFc	S3 E4: The Off-Season Mentality	29:21
267	TtffPEBAHZc	S3 E5: Building A Winning Culture	35:12
268	j5iz0te2S50	S3 E6: The Art of Defense	48:57
269	Usdf742phEc	S3 E7: AAPI Month	32:02
270	WUgpHyqDRGw	S3 E8: Mental Health in Youth Sports	31:15
272	KjfNMnL0sQ8	S3 E9: Celebrating the 50th Anniversary of Title IX	35:24
271	-w0ebpsUTuQ	S3 E10: NBA Draft Edition	27:43
273	kZ7WeZ_d8Xk	S3 E11: Pride Month	35:28
274	qFUErsW3VnE	S3 E12: Court Report - Turning a Program Around	31:28
276	9R6S21TDpyU	S3 E13: Team Culture	34:38
277	4YEPgPwJaS4	S3 E14: Youth Leaders	25:01
278	_qYmyKKfjPQ	S3 E15: Mentoring Youth in Basketball	38:33
## Coaches Corner Podcast: Season 2|PLmPIogZWH3R5EEwNCdW04wdbd0UdrffBW|Coaches Corner podcast
279	VuRJLS2dzG8	S2 E1	29:09
281	l1rt4b_XsWM	S2 E3	28:15
282	WTPjEdHLbeM	S2 E4	33:33
283	ZIIKlxygwUk	S2 E5	24:43
284	lmbdl9-yp-U	S2 E6	22:55
285	XCj9nh6QllQ	S2 E7	32:31
286	a7LsIMNrW5I	S2 E8	30:39
288	g1TfjX4ZWX4	S2 E10	35:00
289	x5R4t8hSrHw	S2 E11	32:35
290	UhYR_eekusI	S2 E12	42:53
## Next Level Mentality|PLmPIogZWH3R4ibnOZJk2ANZlTur0aM-Lc|Life skills & values
291	oq2U-yrcHiY	Next Level Mentality (trailer)	35
292	VPYP-PuZROM	Episode 1: Goal Setting	7:55
293	IwIVvZu8uIk	Episode 2: Concentration	8:20
295	sal94H8i-vk	Episode 3: Teamwork	7:21
294	TV6Wgo5o3bQ	Episode 4: Effective Communication	9:12
296	gUAvDTXHTF8	Episode 5: Self-Confidence	7:19
297	isuTBQ22KKs	Episode 6: Managing Pressure	7:04
302	rzzfjJAZdxs	Episode 7: Habits & Discipline	9:38
298	foOzuQ2LDzo	Episode 8: Positive Self-Talk	7:48
299	p2YMPn1Flf4	Episode 9: Relaxation	8:15
300	WPX7PaXOgYw	Episode 10: Imagery and Visualization	12:43
301	ESpWSnRfkc0	Guided Visualization Exercise	3:16
## "How To" Series (NBA & WNBA players)|PLmPIogZWH3R50YyGXkDsMuEC0k7W5L-LZ|Player & coach instructionals
303	6IezQ_rWQKo	"How To": Donovan Mitchell	3:11
304	ZXTnNJ3ADnc	"How To": Kyrie Irving	3:20
305	6AIhTTKbEK0	"How To": Stephen Curry	3:17
306	mpUp-jMSNiM	"How To": LaMelo Ball	3:28
307	4EVP8xe6MyI	"How To": Damian Lillard	3:16
308	lu4xivZMHz8	"How To": Jaylen Brown	3:21
309	EJL0HW_8LI4	"How To": Zion Williamson	3:11
310	pi1gdHGZw3o	"How To": Trae Young	3:18
311	HzJawx8fMTs	"How To": Giannis Antetokounmpo	3:19
312	MM2cpuS5Jmo	"How To" (WNBA): Diana Taurasi	2:18
313	mc7vFYIBf58	"How To" (WNBA): Candace Parker	2:48
314	Sh1twzVcHgA	"How To": Darius Garland	1:39
315	K9NCz43Ryw4	How to Play Basketball	2:42
## At Home: Intermediate Training|PLmPIogZWH3R5N4MTYQ8BMoWOye8aTbDpf|At home
316	EqT2vZeU-LQ	Power Skips with Cheyenne Parker	38
317	sZMzwteOkzw	Toes & Chest Drill with Meyers Leonard	44
318	T2Ck6PUkWcc	Squat Jumps with Chandler Hutchinson	22
319	fuCNf4nmDpM	Stationary Crossover Drill	47
320	qXo_39pJzh8	Dribble Over the Line Drill with Jarrett Culver	44
321	7EbfR-iEXtc	5-5-5 Drill with Monté Morris	1:11
322	x0sGD-vGNbc	Side-to-Side and Between Dribble Drill with Adrian Alvarez Leo	1:20
323	LcArNRZyJKs	Behind the Back Challenge	1:00
324	g9xzIemNeK0	Turn In Drill with Cody and Caleb Martin	1:11
325	QXmnJSvgRGw	Shot Fake Drill with Kevin Huerter	56
## At Home: Beginner Training|PLmPIogZWH3R4Vo4-MYePVUL5KucPHwzcL|At home
326	xvS6QxWiySY	Knee Hug Drill	47
327	-HaCYS3rrdw	Hold the Stance with Richaun Holmes	40
328	cOkZMUAatdc	Pogo Jumps with Muggsy Bogues	1:00
329	sHJfujdvfH4	Ball Slaps with Reshanda Gray	35
330	05uJnRGU9PQ	Stationary Fingertip Drill with Jessica Davis	42
331	mOpXUc7IHjY	Single Leg Roll with Daniel Soares	1:14
332	5NGuEN0OHys	Stationary Pound Dribble Drill	50
333	HRSjM7Dt1V0	3-3-3 Dribbling Drill with Coby White	39
334	zFZEqPFnhPA	One-Hand Shooting Drill with Allan Houston	1:04
335	N2nos0uhtW4	Form Shooting with Duncan Robinson	29
## Coaches Corner Podcast: Season 1|PLmPIogZWH3R5RbMwFar08UoZndjJdgnwR|Coaches Corner podcast
336	kb3smQZA7pc	S1 E1	41:53
337	m3Lwgf5vmtY	S1 E2	39:56
338	CZSCSgmuN1w	S1 E3	50:08
339	-_VGbdZg6xU	S1 E4	46:35
340	LvzNer8uG5I	S1 E5	47:04
341	n379DGUSK5w	S1 E6	54:17
342	BnXRHhwx1gk	S1 E7	56:01
343	mk6KBHk_k5U	S1 E8	37:54
344	K7KFy806eBo	S1 E9	43:38
345	0wkB_0yh428	S1 E10	48:04
346	TehIgmAQ3KM	S1 E11	44:28
347	EBXKQO8jyH8	S1 E12	42:42
## At Home (short drills)|PLmPIogZWH3R7AToM3Idb8a3YHpqTMH1wd|At home
348	Jy1dH97NW9A	Single Leg Wraps Drill	55
349	dJI2q9TPdig	Line Hops Drill	59
350	oNFbXAm4vyo	Lunge & Jump Drill	47
351	2vYUUPPasyQ	Perfect Shot No Basket Drill	1:11
352	KWnGBMiTMz0	Same Foot Same Hand Finishes	1:13
353	q3o8wauWL-o	Side To Side & Exchange Drill	1:08
354	LR1FVzEhX-4	Holiday Hoop Challenge	1:07
355	PprgCiFUYzU	Push Up Challenge	1:28
356	kmzFc6ygYwM	Jarrett Culver: Jr. NBA Combine	43
357	v3HaJX67tTw	Work from Home: Toronto Raptors - Sergio Scariolo	1:05
358	OFPDqu9oATI	Work from Home: Toronto Raptors - Adrian Griffin	1:06
359	E9DfgPraGcs	Work from Home: Memphis Grizzlies	37
360	NQkdxvMKIag	Work from Home: New Orleans Pelicans	40
361	2fKOK6_Ue70	Pull Back Dribble Breakdown Drill with Kyle Cummings	57
362	JXxYZalVIXo	Work from Home: Toronto Raptors	1:07
363	-qHNovlXzRA	Ball Handling Drill with Gordan Giriček	50
364	T8ZQbk4xBBU	Shadow Passing Drill with Evan Unrau	52
365	0AxgiIFkm3w	1-2-3 Triple Threat with Shannon Clancy	1:24
366	E8QgrK4AYZw	Seated Over the Leg Dribble Drill with Adam Harper	34
367	ftJn8nFqdOU	Work from Home: Cleveland Cavaliers	1:30
368	ByR6fXdpRCY	Work from Home: Atlanta Hawks	56
369	Kb7PpgY9flE	Stationary Figure 8 Ball Rolls with Dee Lancaster	46
370	jyODLHNj868	Work from Home: Minnesota Timberwolves	1:28
371	yeHbMklfiXk	Figure 8 Drill with Codell Zillmer	37
372	uvu17HOkUXg	Work from Home: Detroit Pistons	48
373	Pt5DRtwxg5A	Work from Home: Bobby Jackson	1:08
374	dFMP_JD4oTo	Stiff Knee Ankle Hop with Isaiah Wright	38
375	d_gssPjz5tg	Two-Ball Dribble with Bob MacKinnon	1:16
376	GzBmQlOSodw	Work from Home: Darnell Lazare	1:02
377	Y0ZGtSX4xJA	No Ladder, No Problem Drill with Daniel Shapiro	49
378	rjTME57MpTQ	Two-Handed Dribble with Adrian Carrion Armas	1:06
379	LOw0B-0njes	Her Time To Play Panel - Exercise	32
380	fCDiGvwMS_E	Work from Home: New Orleans Pelicans (2)	1:00
381	rP23yd8-K-c	Work from Home: Steve Blake	1:36
382	eAtYtTbBWnE	Yoga with Myles Turner	1:23
383	wEtfWdwTazk	Push-Up Challenge with Jeremiah Boswell	1:28
384	BJmnQ6gregc	Work from Home Clip	1:18
385	1geLDehn-VY	At Home 3-Minute Compilation	3:27
386	-bTgYKfUa50	Basketball Burpees with Felipe Eichenberger	38
387	ZB2ARp7iKO0	Form Shooting Drill with Chiene Jones	53
388	cek0Di3VWsk	Work from Home: Mike Gerrity (Cleveland Cavaliers)	1:23
389	nL73-bRSfs0	Coach of the Year Semifinalist - Warm-Up Dribble	33
390	7KxoPvB3Qc4	Her Time to Play Panel - Jazmine Jones	45
391	dJ_GZlmRAH4	Lateral Skater with Isaiah Wright	35
392	6LhNDJb1IkU	Work from Home: Lindsey Harding	42
393	Tbx-yP0g_WQ	Work from Home: Jason March	1:22
394	d8-Mwj4W7wo	Finger Dribble Drill with Tanny Zhao	3:33
395	eQl8LSctlgk	Single Leg Jumps with Nico Loureiro	38
396	phaPKpThijA	Triple Threat Chair Drill with Nicole Lengel	46
397	yqK3Gu_jDM0	Her Time to Play Panel - Chennedy Carter	46
398	ZIiKkXKnLx8	Work from Home: Sam Jones	58
399	triKlTRyOQs	Single Leg Squat to Reach with Javair Gillett	1:14
400	K-LbJUr8Eis	Wrap & Pivot Drill with Jeremiah Boswell	51
401	87P89l_PX5Q	Coach of the Year Video - Keela Doerue	56
402	3vGW0I9xrKQ	Leg Wrap Drill with Sam Taub	44
403	Im_e_ZYsnEI	Ladder Drill with Dan Liburd	1:28
404	blmKmm0-f7U	Military Form Shooting Drill with Jeremiah Boswell	57
405	sReTcYvz9lY	Glute Bridge with Henry Utku	58
406	qrDWlEu0-3w	Work from Home: Memphis Grizzlies (2)	53
407	Kic5v7D3Qjg	Work from Home: Jamahl Mosley	48
408	dd87UbYADY0	Her Time to Play Panel - Lauren Cox	40
409	jji49UYWnak	Ball Wraps with LaWayne McGhee	1:27
410	j7IDEylp14k	Ankle and Knee Stability with Vanja Cernivec	1:32
411	iwZIa4vqU0Y	Pound 1-2 Step with George Ellis	49
412	2dWbKd9Q0e0	Split Squat Hold with Rob Newson	1:10
413	DqHnhI2UNXw	Workout Clip - Jamal Murray	46
414	wezoVi3aLT8	Shot Fake Drill with Jeremiah Boswell	44
415	WHjh3D4J0ek	Lunge and Wrap Challenge with Vin Bhavnani	50
416	7tAsWrs04-o	Work from Home: Nate Bjorkgren	1:01
417	OXwbRY_WzxA	Her Time to Play Panel - Satou Sabally	30
418	wjbZlitG8Ew	Strength & Speed Wall Drill with Evan Unrau	50
419	osjf_ERYDBg	Figure 8 Drill with Johnny Taylor	45
420	WsAUU7cMQ3Y	Work from Home Clip (2)	1:40
421	vCh4cUD095U	Cross, Between, Behind Drill with Kelly Oubre Jr.	29
422	be4q3ngt59w	Side-to-Side Dribble Drill with Bryan Gamroth	1:01
423	xuOlcPH5mOE	2-Ball Passing Drill with Jonathan Chang	42
424	Xe2iiD0VvVE	Dribble Juggling with Jamal Murray	30
425	xXtmu-ycZ04	Footwork Drill with Ian Thomas-Minor	54
426	yKu4llXidUU	Reverse Lunges with Kohei Tamagawa	49
427	d9Jugj56KZ0	3-Shot Challenge with Michael Wilbon	51
428	Kw7yNAzQl90	Heel & Shoulders Drill with Admiral Schofield	1:01
429	EdVc2TMdOXE	Ball Taps with LaWayne McGhee	1:11
430	PlZm-SRbsV4	Dribbling Drill with Lorena Infantes	48
431	fZlRnhEezcY	Bent Over Row with Jasper Bibbs	57
432	N37ZEIlFTn0	Fire Feet Hip Rotation with Andrew Mattson	50
433	50LrbRWzehI	Defensive Lateral Movements with Adam Linens	53
434	paPA1Ykxti8	Plank 5s with Neal Meyer	46
435	xt768s09iOM	Dribble and Catch Drill with Kyle Cummings	1:04
436	Vcwu6AL7OlY	Yoga with Myles Turner (2)	1:29
437	qFkZyn20_JA	Single Leg Squat Jump with Isaiah Wright	46
438	RuPa0kDajB8	Walking Quad Stretch with Sam Chatman	56
439	2-UpcXOBlT4	Dribble Balance Drill with Bryan Gamroth	1:00
440	HLxDIwm--Gg	Walking Plank with Felipe Eichenberger	35
441	nNMAKVtSU0U	Between Cross Drill with Tanny Zhao	1:12
442	smep7bcjAh4	Tuck Ball Drill with Isaac Bonga	55
443	r0OV7NKnz_w	High Pull Drill with Willie Cruz	42
444	pzgw5nZODbE	Side Lateral Push Drill with Bruno Fernando	1:01
445	hJ6VqlDFEc8	Lateral Dribble with Adrian Carrion Armas	55
446	jnZD8Iyibp8	Quick Feet Drill with Nico Loureiro	47
447	37yuUyq7flg	1-2-3 Skip Dribble Drill with Reggie Jackson	43
448	JLXPEaUEgPA	Hustle Drill with Sam Taub	55
449	yCS_aw-BLiM	Figure 8 Dribbling with Mike Conley	1:01
450	sx3pirZWJMw	Form Shooting Drill with Bob MacKinnon	1:17
451	vpTtvgageNo	Hamstring and Quad Stretch with Josh Jackson	57
452	2J-RNMeK-dY	In Place High Knees with Kurt Joseph	34
453	W1EtOdc0iXo	Waist Wrap Drill with Chris Boucher	39
454	hFPerYzQ7QI	Agility Ladder Single Leg Hop with Craig Slaunwhite	37
455	TxepcO11avk	Walking Hamstring Stretch with Henry Utku	50
456	igXw03w6swY	Backpack Resistance Exercise with Claus Souza	1:06
457	Wmkoj-4hiyo	Side Plank Clam Shell, Reverse Lunges, One Leg Balance with Eric Foran	1:02
458	q1-TFWxKZKc	Two Ball Dribble with D.J. Augustin	1:08
459	1wYXo8l2k58	Box Out Drill with Baye Keita	51
460	RPvIZza7e_Q	Dribble to Shot Drill with Terence Davis	48
461	owjDRAUOwOs	One-Hand Shooting Challenge with Allan Houston	1:20
462	-0JVMp-ARmo	Split Lunge Hop with Javair Gillett	59
463	_k2uzgSH83k	5-Pass Challenge with Jeremiah Boswell	1:06
464	3TtTd3lFPwQ	Jab Drill with Nassir Little	58
465	CeYJgpe8-9k	Defensive Slides with Semi Ojeleye	1:06
466	sctBe098dBU	Plank Shoulder Taps with Tyler Austin	35
467	Jas8j1HPOlE	Footwork Circuit with Jerome Williams	2:04
468	S4lweKgFG4I	Half Kneel Punch Out	37
469	hRquvq0GwMY	Pregame Dribble Drill with Gordon Hayward	1:01
470	y6n-ZkbWoZA	3-Shot Challenge with Ian and Noah Eagle	1:56
471	wguQdTZTs6U	Tap to Triple Threat with Moe Wagner	46
472	92eLAf8HNuU	Push Up Drill	46
473	dSeTFvZVeTw	Basic Plank	58
474	txeWU9HiPoQ	Handling Circuit with Mo Bamba	2:46
475	kClC3BdfnYY	Straight Arms, Straight Legs Stretch with Sophie Cunningham	36
476	QWmmIuBgdEI	Spider and Flat Dribble Drill	1:05
477	axRQuIDDb_k	Walking Lunges	1:12
478	6v7V9MVfW7k	Waist Wrap Drill with Harrison Barnes	27
479	nMpdkunmigc	Stair Runs and Bear Crawls	1:11
480	-pVA6-QH2PE	Between the Legs Challenge	1:25
481	GcFrF-y0b7o	Ski Jumps with Coach Kurt Joseph	51
482	JX2GAvrkbgI	3-Shot Challenge with Miles Brown	1:06
483	f5CPi9RXRdU	Plank Dribbling with Malcolm Brogdon	26
484	BKgikqdmgdU	3-Shot Challenge with Chiney Ogwumike	1:05
485	dRiWHFeNT_s	Ball Handling Drill with Josh Okogie	1:04
486	KB_LMztq9nQ	Wall Sits with Willy Hernangómez	26
487	EbUpAf92-VY	Agility Drills with Cody Zeller	1:12
488	Zzqbi2U4FV4	Tap to Triple Threat with Horace Grant	48
489	tb4yjrVNH0A	Quick Feet Tap Drill with Ty Jerome	29
490	K_kd2GhhwNY	Ball Bouncing Drill with Muggsy Bogues	51
491	XsEC_m5CpeU	Dribbling Drill with Collin Sexton	28
492	jEam5wRa4p8	Balance and Stretch Drill with Danilo Gallinari	29
493	IomomnysVZs	Walking Hamstring Stretch with Isaiah Thomas	38
494	_IHZvAbEq7c	Dribble Balance Drill with Myles Turner	39
495	MfFzUk41ssI	Crunches with Wendell Carter Jr.	30
496	W6hAZLvtysc	Cross, Between, and Behind Dribble Drill with Moriah Jefferson	21
497	v9J6ensus7A	Side-to-Side and Between Dribble Drill with Matisse Thybulle	22
498	bCmnujD0EsM	Jr. NBA Spelling Bee	1:28
499	nVIw-iVf3Z8	Quick Feet Drill with Devonte' Graham	42
500	aajyiczVQ68	Workout with Renee Montgomery	1:03
501	i_qYQFxCnas	Jump Squats with Bill Burgos	47
502	3ySw3DqzYLo	3-3-3 Dribble Drill	56
503	zmUKw3W_ACI	Two-Ball Dribbling Drill with Jaren Jackson Jr.	41
504	E51yYkTbIWE	Lunges with Larry Nance Jr.	1:16
505	vYb54dQL-xU	Bent Knee Side Plank	59
506	CyuAlk6uMU0	Dribble Over The Cone Drill	1:19
507	CVbvB-5lbXg	Line Hop Drill	57
508	68bBiHyPciQ	Balance, Balance, Shot Drill with Rick Carlisle	1:13
509	x182mWNe5n0	Welcome to Jr. NBA at Home	37
510	3WsV5sNZmpE	At-Home Three Point Contest with Trae Young	31
511	qdFOoFpIx2Y	Stay Active with Jewell Loyd	1:59
also: 173 174 375 379 332 327 321 399 398 402 403 401 175 385 387 386 384 382 383 176 177 178 325 423 322 179 320 180 181 454 316 324 329 317 460 182 328 318 334 326 183 333 335 323 319
## Defense|PLmPIogZWH3R49KmlPCeyzY8XyQSprfg_Q|Skill drills
512	CRxXwyhU5Aw	Coach Says Drill	2:27
513	j7JUvMrXLRk	Side/Lateral Push Drill	1:59
514	P-fqrEYD6sQ	Follow The Leader Slides Drill	2:18
515	380WaSj2DxE	2-Person Closeout Drill	2:04
516	8Ww5Lsj7ZLI	The Jump To The Ball Drill	4:23
517	PggPs5r-iJY	3-Touch Defensive Drill	3:03
518	6mzS2sVhcdg	The Closeout Breakdown Drill	1:47
519	2w59g76DL8w	The Foot Between Drill	3:45
520	Xh1abiF-eeM	Tracing The Ball Breakdown Drill	2:34
521	tjIwAgcm1ts	Fundamentals Of Tracing The Ball	36
522	HJwBzfT3ZJc	The Defensive Mirror Drill	7:51
523	2TZ_KE2LmyE	Shell Drill 3-On-3	11:08
524	HK4KwpmzlYE	Shell Drill 2-On-2	7:12
525	dYmeloQdxLs	Defense, I Love It Drill	49
526	qlkloL-KBPc	Defending The 2-On-1 Drill	5:13
527	5BooKhyL1o0	Ball Up Ball Down Drill	4:13
528	aSvFDJcIzys	Closeout, Slide, & Backpedal Drill	1:10
529	G3pVP5rktVg	3-Second Deny Drill	3:58
530	FWWi46rqCec	Closeout 1-On-1 Drill	1:30
531	fwPykVQ1xpM	Back 1-On-1 Drill	1:51
532	O7ZnEOIHciE	The Deny Layup Drill	3:55
533	rJZ4BuMh7qM	Side/Lateral Push Breakdown Drill	2:59
also: 158 159 161 163 162 160
## Rebounding|PLmPIogZWH3R7gz2RyNlqYensTYcBRss5X|Skill drills
534	J6QmHTVdKKc	No Ball Box Out Drill	6:04
535	bhTAm_1UflA	3-Second Box Out Drill	4:20
536	4nGy-LhPGtc	Tag & Pursue Drill	7:53
537	gQNmBiAvJHI	Self-Toss Rebounding Drill	1:47
538	hEJ_fs4sG2w	The Wall Box Out Drill	4:24
539	rjAT8hKlSuw	Toss & Get It Drill	1:36
also: 144
## Passing|PLmPIogZWH3R6gI4Hru6TKxf0XTz4UMN39|Skill drills
540	ViGywjT5Vrc	Pound Between & Pass Drill	2:04
541	akNbK7X_EsM	Pound & Pass Drill	4:24
542	O0KoiTwN7Yw	Stationary 2-Ball Passing Drill	1:34
543	j8Hbk7-qy8A	The Kick Pass Drill	2:25
544	dVNOFVgxXjs	The Kick Pass Breakdown Drill	2:33
545	7We03w2lXMM	Post Pass & Screen	4:55
546	Xe3mMaGXXWs	Post Pass & Relocate Drill	4:27
547	xfdPkdVjo9Q	Post Pass & Cut Drill	4:56
548	BbEJ26PoN34	Star Passing Drill	3:23
549	UxN-i7WnOGs	Pass & Follow Drill	2:08
550	OfiV-0qRtr0	High Low Passing Drill	4:11
551	TZUJYK7i8bA	4 Corner Passing Drill	1:57
552	y7uxFUC9phU	Overhead Pass Drill	1:01
553	HL6KBD31-zQ	Stationary Partner Passing Drill	3:09
554	jgqdv9ySjYM	Jump Stop, Pivot, & Pass Drill	2:26
555	8F4D7KWWLl8	Dribble & Pass To A Target Drill	1:50
556	sdZFewSdJqQ	Who Is Ready Drill	2:34
557	aAK8iqHXX9A	The Pass Is Faster Drill	1:42
558	RT13mVgyxxU	Open & Decide Drill	2:08
559	vprXdk5f-pA	Catch With Coach Drill	1:25
560	Lr0zBmUQDyk	The Shovel Pass Drill	1:56
561	gK-UADw3ZQs	The Shovel Pass Breakdown Drill	2:10
562	l0LQMgMqFUE	Backdoor Pass Layup Drill	2:27
563	HVfq7bKuvOU	The Backdoor Pass Breakdown Drill	4:17
564	lwIiXSVdj14	The Pass Fake & Drive Drill	2:54
565	hgou9028ZNE	The Pass Fake Breakdown Drill	2:34
566	scQxZL2KYrA	Partner Running Pass Drill	2:34
also: 142 141 140 143 139
## Offense|PLmPIogZWH3R7aDnFzgsvcCJi2D64vu6B1|Skill drills
567	lbnUUaYWGFc	Reverse The Ball Drill	1:43
568	8WNXzc04T8g	Drive & Kick Competition	2:06
569	wH79CAnB9Vw	Give & Go Drill	1:55
570	9bbQHNAG5Yg	Receiving The Outlet Pass Breakdown Drill	1:11
571	YAyFm_aGpGw	Filling The Corner Drill	1:43
572	gjLbJ2_UH7I	The Jab & Attack Drill	3:20
573	sz45B4GpEXw	The Backpedal, Slide, & Sprint Drill	1:40
574	QSzapEqhOaE	V-Cut Layup Drill	1:13
575	NNJaA7XiuAQ	V-Cut Breakdown Drill	1:16
576	Ggg1unQOFfY	The Jab Step Breakdown Drill	2:51
577	OCAi4EOsm9g	On The Whistle Jump Stop Drill	1:51
578	YzadRKLSMB4	Pass & Cut Drill	1:39
579	8O0geioCEmM	3-Person Pass, Cut, & Replace	2:15
580	T5RTMkOiqyk	Tuck Back Drill	1:25
581	5DgXrx7ZkHU	Reverse Pivot Drill	1:43
582	3GPNfqIzs9Y	Forward Pivot Drill	1:31
583	NFP7zCMy7L0	Dribble, Jump Stop, & Pass Drill	50
584	Is7GyXhvvag	Backdoor Cut Layup Drill	2:19
585	7WU_lb8t3Gk	1-2-3 Triple Threat	1:03
also: 138 154 148 151 150 152 156 155 146 145 149 147 153
## Shooting|PLmPIogZWH3R59Dr1P0aWjSPbYVO206PYe|Skill drills
586	xq_TClGNRQk	Baseline Drive Same Side Post Shooting Competition	1:57
587	hI0aUdwBAqw	Layup Hi-Five Drill	2:22
588	NqgaWL7b86A	Using A Screen Shooting Drill	4:52
589	XXjV6wYmQKE	Drop-Step Breakdown Drill	3:37
590	gJnAfOCArNc	Spin Step-In Drill	3:07
591	mDLAl96CjCo	Post Pass Shooting Drill	4:21
592	2hJI6oXB7Y4	Pass & Drop-Step Drill	3:02
593	9z6NtAuiB4U	Layup Skip Drill	2:50
594	poOeNtq0Uw0	Jump Through The Hips & Finish Drill	4:52
595	O5b5HaxCE3U	Catch, Turn, & Shoot Drill	4:19
596	xolJZP1HAN4	4-5-4 Drop-Step Drill	2:20
597	ajAQJRkSkIo	In & Out Crossover & Shoot Drill	5:13
598	42xpPJO7xCo	Elbows Finish Drill	3:07
599	4O54lN9teZU	On The Block Finish Drill	1:57
600	wJIz5ThSTbA	The Out Cut & Shot Drill	5:15
601	jTEZKUcEyEQ	Up & Under Breakdown Drill	1:54
602	EjuriLKhtxQ	Euro-Step Layup Drill	1:39
603	YlLibwaQJF0	Euro-Step Breakdown Drill	2:25
604	px6g9M-sexI	Loop Shooting Drill	2:01
605	hvo7psfb7ag	Chase Layup Drill	48
606	AueLd1-H1V8	Jump Stop Shooting Drill	2:15
607	qVOHQWKjb9k	Block To Block Shooting Drill	1:50
608	r9qfgYbWARQ	The Layup Bowling Game	4:16
609	C_0ccXOz2QI	Knockout	2:46
610	Auzwv0cDHIc	The Shot Fake 1-Dribble Pull-Up Drill	2:42
611	9L2sWmFi0gA	The Shot Fake Breakdown Drill	2:04
612	agCZTsxYI9g	Partner Step-In Shooting Drill	5:30
613	KCYAeuepnNw	Around The World	1:54
614	PbJ4QU3E4Fo	Shooting Line Game	56
615	ihKEQGn3KNo	Perfect Shot (No Basket)	1:45
616	Izm5IpoOGbM	1-Step Form Shooting	2:04
617	90uldSUI2Lo	Make For A Cone Game	1:35
618	lIezoHBdF-k	Form Shooting-2 Hands	1:32
619	WQe_EJF9BL8	Pass & Up & Under Drill	1:56
also: 130 134 133 136 135 132 131
## Footwork & Conditioning|PLmPIogZWH3R51KdTX527FhFeF0EF5GvAB|Skill drills
620	Fpns28JNFpo	Freeze Tag	1:30
621	UVRgeAYA3SM	High Knees	2:52
622	hsO_dSeRBFY	Forward, Backward, Lateral March	3:16
623	lnNZ5h7tBXg	Forward & Backward Run	2:14
624	OKZ9V4Mt8Vk	Explosion Leaps	3:05
also: 122 124 123 121 120 119 118 117 116 115 114 113 112 110 109 108 107 105 165 111 106
## Ball Handling|PLmPIogZWH3R4xiAiSfYtc0fAoRoUYiUSk|Skill drills
625	dMdBt2SfwHc	Dribble Balance Drill	2:13
626	I768xjquFzk	Dribble Balance & Push Drill	2:08
627	m6Mv2467mPs	In & Out Crossover Breakdown Drill	1:52
628	l9EC1dzQ4WY	Between Cross Breakdown Drill	1:50
629	tlNDUvk9GR4	2-Ball Jab Drill	1:55
630	9ajQMW1RQ8E	Pull-Back Dribble Breakdown Drill	1:54
631	AH8jtkNA5KU	Stationary 2-Ball Dribble Drill (Alternate)	1:59
632	wLt6C0MkRq4	2-Ball Alternate & React Drill	3:11
633	cGQ7dXW0jCA	Behind The Back Wrap Breakdown Drill	1:59
634	xTtNAM2l8DM	Moving Between The Legs Drill	1:57
635	esyfJhH3NWU	1-Ball Pound 1-Ball Control Drill	3:17
636	f7tB5drRCNA	Dribble Freeze Tag	1:50
637	8v-C9SsbN9s	"Coach, What Time Is It?" Game	2:21
638	RqJBBRCX5oY	Behind The Back Wrap Drill	2:01
639	e20g_Gl3yms	The Red Light Game	2:12
640	ys89FbETe3c	Stationary 1-2 Behind The Back Drill	1:56
641	6nfnBHvDkRk	Stationary 2-Ball Dribble Drill (Same Time)	1:58
642	Fy3gNOuxHmw	Stationary In & Out Drill	1:52
643	kuvuoE8JcZ0	Walking Between The Legs Drill	2:00
644	KIBJzEn_QG8	Stationary Under The Leg Dribble Drill	1:32
645	fk4NRCuWg2k	5-5-5 Creative Dribble Drill	1:15
646	7rmwTjA4OXQ	Behind The Back Challenge	1:32
647	l9wet2iXRuI	The Figure 8 Dribble 4 Drill	2:16
648	ePFcKfkDWZc	Figure 8 Fingertips Drill	1:59
649	LrqfDY8JRtE	Over The Line Dribble Drill	2:34
650	dULzc0gf9WQ	Retreat Dribble Drill	2:02
651	vvHUzu6XC-0	Walking Dribble Drill	2:40
652	MqJL-0LPJR4	In & Out Overs Drill	1:52
653	NNatij1m2tY	Creative Cone Dribble Drill	1:58
654	b1R15D1gaIA	3-2-1 In & Out Dribble Drill	1:44
655	MdcaAwjwh6I	Ball Slams Drill	1:37
656	IC9WsV0vkTo	Waist Wrap Drill	1:57
657	8NiQszvmHho	Finger Dribble Drill	1:51
658	aTk6d-UfGOQ	1-Hand Moving Rolls	1:02
659	vn4osCorjCI	Moving Side-To-Side Rolls	1:26
660	QpvK6UnPQso	Smacks Drill	1:02
661	_XXSmPJS8_M	Toss And Catch Drill	2:05
662	KmJburYaPlE	Up Or Down Game	1:48
663	OiSVkWPT0nk	Running Dribble Drill	2:45
664	2_Nqc7eXkBM	Stationary Crossover (Low/Middle/High)	1:38
665	pwZjN4dqVFc	Tap Drill	1:18
666	kkWkt_hUp6k	Between Cross Behind Dribble Drill	2:02
667	tjub-087BWw	Walk To Jog Dribble Drill	1:59
668	MzpOzJEJdPc	Dribble Relay Drill	2:06
669	b3hXI87nAtE	Between The Legs Challenge	1:32
670	kKh0G1xzN2k	Front To Back Dribble Drill	1:10
671	uzlPd54K8s8	Follow The Leader	1:07
672	qnzaBf7aQGs	Dribble Knockout	1:45
673	1Sp_dQorGvA	Cone Dribbling Drill	1:35
674	1Pg4FjyXfqE	Stationary Figure 8 Rolls	1:34
675	5TAlTtWxphk	Single Leg Rolls	1:40
676	v1Et3nW1IQ8	3-3-3 Dribble Drill	1:03
677	UY1Z4bKUZRU	High Dribble Drill	2:29
678	qBkSOtWQe4o	Low Dribble Drill	1:59
679	MLaayKKMCLY	Middle Dribble Drill	2:28
680	aLgAn25IOso	Over Under Relay Drill	1:29
681	D2hhRG2Hda4	Scissors Dribble Drill	1:37
682	t6YYf3kkwhk	2-Ball Low-High Drill	1:40
683	HI3uylRp1OY	The Zig Zag Drill	1:28
684	pxVyXrWjIIU	Capture The Cones Game	2:14
685	yHR1TO7-sJQ	Side-To-Side & Between Dribble Drill	2:23
also: 128 127 125 129 126
## Player Instructionals|PLmPIogZWH3R6NS8KiNiZy03SlJk_ep05g|Player & coach instructionals
686	y11vH_H7uWo	Chris Paul on Ball Handling	1:46
687	1ev9GSL5Q58	Mike Conley on Ball Handling	1:53
688	mfJ3WeVqjRs	John Wall on Defense	2:18
689	Unkub4jn_OA	Rudy Gay on Offense	1:39
690	1yHyyIhWjeI	Kenneth Faried on Rebounding	1:44
691	uYTXkHSV1UE	Danny Green on Shooting	1:40
692	ofA9c5HbJVE	Nerlens Noel on Conditioning	3:01
693	dSQtAbGMWkw	Jeff Teague on Passing	2:14
694	IlTRQZz4NV8	DeMarcus Cousins on Offense	1:55
695	iuqBDuSSXik	Tyson Chandler on Man to Man Defense	2:46
## Coach Instructionals|PLmPIogZWH3R7_wIqMC--Kmjxkwl6fvxzO|Player & coach instructionals
696	SpjsZAOkq1s	Rick Carlisle: Proper Shooting Form	2:14
697	efKp9IrIBX4	Rick Carlisle: Shooting Off the Catch	1:29
698	ULrFiFFC78Y	Rick Carlisle: Shooting Off the Dribble	1:46
699	BmLZlub1D60	Steve Clifford: Basic Dribbling	1:51
700	L16eMDpjC1Q	Steve Clifford: The Pivot Foot	1:49
701	RzfTPLwhAsc	Brett Brown: Scoring on Offense	2:21
702	XZOZPMYorj8	Brett Brown Teaches Offensive Skills	2:17
703	d-n9hvS7SAA	Dwane Casey Teaches Defensive Stance	2:12
704	x6Yx8e2UVyc	Dwane Casey Teaches Closing Out on Defense	2:00
705	GOP0CJ1o6cE	Terry Stotts: Passing	1:07
706	NCxCa9deu_8	Terry Stotts: Passing with a Partner	1:39
707	jBlPmx-buwg	Terry Stotts: Passing On The Move	1:34
## Practice plan videos|-|Practice plans
708	ceKC6gb0dM4	Compliment Session	55
709	09V0E8sB8Fs	Curl & Pop Drill	3:01
710	yUTiQKwhe58	5 On 0 Fast Break	3:06
711	vzibhlQkLEk	1 On 1 - 3 Stops	3:25
712	uI-wIVYcjG0	Digging in the Post	3:26
713	6iQSuXzQsQI	1 On 1 Dribble Out	1:29
714	dvsaXAa32Pg	1 on 1 Cones	1:39
715	3E1IhVfrHlA	Read the Hand Drill	2:54
716	pSnjsXXBrHo	Rhythm Dribble Drill	2:19
717	52bAFA_xX0M	Same Hand, Same Foot Finishes	1:38
718	ft0zC5nnYfQ	Contact Dribble	1:58
719	mASVxSRpjaA	Stationary 2-Ball 1-2 Cross Drill	2:32
720	RuHLV7qanmY	2 On 2 - Cones	1:42
721	jQNUm-2xpog	Motion 4 On 0 Screen Away & Cut	3:17
722	QT00Y2qRSaU	3 on 3 Numbers Game	1:45
723	YMIaXb6EdeI	2 on 2 Numbers Game	2:35
724	Xv32dEBLhzw	Progression Shooting Competition	4:23
725	kv86RSz1m4o	2-Bounce Shooting Game	2:07
726	c7aOHMgwbqw	2 on 2 Drive and Kick	2:26
727	_r_gftbjgZY	Slide & Pass Drill	1:21
728	7OT3vgmBnhA	Form Shooting-2 Hands (long)	4:02
729	SgLIf69rRIs	Group Close Out Slide & Trace Drill	2:34
730	bBPqkNy1XE4	1 on 1 Numbers Game	1:59
731	y-W7FwzXvgI	Teamwork Carry Drill	1:25
732	_ususc19m-w	Know Your Team Game	1:10
P Rookie Practice Plan 1|PLmPIogZWH3R77pAfdAD3t5_Q9sKlwdG41|732 120 661 660 665 656 614 731 637 708
P Rookie Practice Plan 2|PLmPIogZWH3R6dNWe85hrC5AGatOcT4EB_|106 622 621 105 513 661 660 665 126 678 679 662 553 585 624 614 639 708
P Rookie Practice Plan 3|PLmPIogZWH3R5DT5_cVxeF1IKoEiGJsvaT|660 665 675 664 559 615 731 512 708
P Rookie Practice Plan 4|PLmPIogZWH3R5b9zo7PweaHhQRK73GAYPa|674 659 667 662 582 587 593 578 513 730 637 708 164 137
P Rookie Practice Plan 5|PLmPIogZWH3R4skPD8nbWtSpc1O23JH9j1|620 658 678 679 677 651 553 559 616 537 569 636 617 708
P Rookie Practice Plan 6|PLmPIogZWH3R7LwzBK43lKxel7_GfPp0kK|663 671 683 607 617 525 513 723 708 727
P Rookie Practice Plan 7|PLmPIogZWH3R4HjhrngLYp2sjFsUidh7U2|678 679 677 673 553 578 581 537 613 617 567 730 723 708
P Rookie Practice Plan 8|PLmPIogZWH3R7u8CbIR82yIE8nS6r4pwHF|625 673 671 684 558 618 613 521 520 608 722 708 728
P Rookie Practice Plan 9|PLmPIogZWH3R6F-sM6IFy_Iv-zzvdM2PW5|625 626 680 556 539 606 567 512 722 708
P Rookie Practice Plan 10|PLmPIogZWH3R6v_V-gUH_EjidSSy_NpML9|120 678 679 677 651 673 684 616 151 568 617 723 708 100
P Rookie Practice Plan 11|PLmPIogZWH3R4GWfQUEmr9A0Nypsb-WAjO|620 673 671 607 613 583 539 573 578 514 668 722 708 98 103 101
P Rookie Practice Plan 12|PLmPIogZWH3R52-7M5jFj7V28LOES4CV7S|106 622 621 105 513 645 653 613 614 554 608 730 722 708
P Starter Practice Plan 1|PLmPIogZWH3R7a9M1dExwjxaFq7mSSCrJ6|165 106 676 673 552 614 557 525 668 722 708 164
P Starter Practice Plan 2|PLmPIogZWH3R4eq9_9K3K2AQD0yD6-mvO5|122 123 125 650 152 570 133 589 587 135 603 585 578 513 598 722 708 137
P Starter Practice Plan 3|PLmPIogZWH3R6hDI8wMAK7_5gusYhxSBjS|620 664 644 142 544 543 136 601 619 617 130 537 580 151 568 515 708
P Starter Practice Plan 4|PLmPIogZWH3R4ZbSEAmRIV7QPYe70JUVLB|678 679 677 664 676 663 549 566 618 590 604 579 567 161 518 530 708 728
P Starter Practice Plan 5|PLmPIogZWH3R4QaUvV7V3VtT7lmHCtssUE|120 641 631 645 139 565 564 131 611 610 534 513 149 150 588 521 520 723 708
P Starter Practice Plan 6|PLmPIogZWH3R5w4Fn536hFcJ0SVIyWqWVi|657 625 636 606 538 145 576 572 579 162 526 609 722 708
P Starter Practice Plan 7|PLmPIogZWH3R5RjtHFtz3tdbo6lsoabRs-|670 625 626 667 556 555 615 539 580 577 599 598 722 708 157 100 729
P Starter Practice Plan 8|PLmPIogZWH3R7KnnvOkZ2of151DrP6_Hz5|106 622 621 105 533 655 657 626 555 566 558 618 612 605 607 545 514 531 708 727 728
P Starter Practice Plan 9|PLmPIogZWH3R6yJXeBOOjQNm6IK4z0K9N0|121 124 660 665 676 642 578 558 604 539 551 557 722 708 726
P Starter Practice Plan 10|PLmPIogZWH3R6ZbYEBxpkkwjLGUfYLmb7Y|107 661 678 679 677 683 672 566 577 580 520 599 598 708 725
P Starter Practice Plan 11|PLmPIogZWH3R7lnvZ6Z3X4t1PtBh3fjwaz|648 670 676 626 663 558 535 578 567 722 708 102
P Starter Practice Plan 12|PLmPIogZWH3R6_SbXwevSxmpDATHHNUc_C|106 657 645 663 556 554 555 583 604 606 537 723 722 708
P All-Star Practice Plan 1|PLmPIogZWH3R6MnRJutRiQgspLSSNs5CR2|623 624 165 673 669 681 682 554 610 708
P All-Star Practice Plan 2|PLmPIogZWH3R4xejF0SxokNRxMnAYPQvT8|108 110 113 117 633 638 682 566 614 529 516 708 724
P All-Star Practice Plan 3|PLmPIogZWH3R5-kYrRYv3fqhBLfjsKs4Y6|114 109 111 116 640 646 541 542 155 571 163 523 708 93
P All-Star Practice Plan 4|PLmPIogZWH3R4EWIL35EYd6QA9Prd8TjZY|112 115 119 127 630 616 146 575 574 619 144 536 151 140 563 562 545 546 708
P All-Star Practice Plan 5|PLmPIogZWH3R4RdGya1H6kQyc4H3GiV6C4|666 129 628 584 147 536 153 586 723 708 719
P All-Star Practice Plan 6|PLmPIogZWH3R5cptUPtjQ8FBmyRNroQDic|118 622 621 653 604 605 708 721 713 714 96
P All-Star Practice Plan 7|PLmPIogZWH3R7A3V9BOEwNHcp1kjXeKRKI|623 624 685 128 627 633 519 143 561 560 595 588 138 600 517 722 708
P All-Star Practice Plan 8|PLmPIogZWH3R7oVizU9bHj3hPguzDWRBMH|634 541 548 547 590 614 708 721 99
P All-Star Practice Plan 9|PLmPIogZWH3R4DYhdUym6r9SHuSYWqltzb|566 654 617 154 592 624 708 720
P All-Star Practice Plan 10|PLmPIogZWH3R4MQ4_PdOD0WKw0V2w6lcMx|110 108 113 117 123 640 646 616 574 619 562 522 708
P All-Star Practice Plan 11|PLmPIogZWH3R4iTtdX1P9Rh9uZG2c2yIZb|623 624 630 654 666 148 540 542 536 586 708 719
P All-Star Practice Plan 12|PLmPIogZWH3R7iS6Ne8PeRwJTbGSZ96Z5S|653 643 604 158 529 159 516 524 708
P MVP Practice Plan 1|PLmPIogZWH3R5Cbo41WW1duaDdJOFKVhFT|165 673 541 708 717 718 711
P MVP Practice Plan 2|PLmPIogZWH3R6EkN7wgvsU5O62DAlDDJxS|160 708 716
P MVP Practice Plan 3|PLmPIogZWH3R5wx1nCfyQYW-dAAGzx1XpW|116 110 111 113 117 629 632 604 571 514 708 710
P MVP Practice Plan 4|PLmPIogZWH3R4pDoN9LlR1Xc-yxcMva__c|623 562 588 536 514 527 708 715
P MVP Practice Plan 5|PLmPIogZWH3R79z1hfCisvktQktixDU1gc|156 141 550 708 709
P MVP Practice Plan 6|PLmPIogZWH3R6tJbj96Q6Pe9wgVyBjKDJk|666 597 526 568 708
P MVP Practice Plan 7|PLmPIogZWH3R4lbE5lVrGN-bIDl_6et6H4|683 572 528 708 713 714
P MVP Practice Plan 8|PLmPIogZWH3R7kY5JRobj88XkTLAetm-ot|566 616 613 708 712
P MVP Practice Plan 9|PLmPIogZWH3R6pTIMy-AKmkM7TATWLxK7R|124 108 110 113 117 619 571 708
P MVP Practice Plan 10|PLmPIogZWH3R6uJtgJKTBVdTngttb_5MiE|115 109 111 114 116 118 123 649 652 673 529 532 708 711 93
P MVP Practice Plan 11|PLmPIogZWH3R5YYGFBUVEX2hzTRSbltTqg|629 632 562 604 708 710
P MVP Practice Plan 12|PLmPIogZWH3R7KOUyv0YzhAtfJARqmoDjH|119 105 107 112 121 122 647 635 594 596 591 708 709
`;
  const V={}, lists=[], plans=[];
  let cur=null;
  RAW.split("\n").forEach(line=>{
    if(!line.trim())return;
    if(line.startsWith("## ")){const [t,id,sec]=line.slice(3).split("|");cur={t,id:id==="-"?"":id,sec,v:[]};lists.push(cur);return}
    if(line.startsWith("P ")){const [t,id,nums]=line.slice(2).split("|");plans.push({t,id,sec:"Practice plans",v:nums.trim().split(/\s+/).map(Number)});return}
    if(line.startsWith("also:")){line.slice(5).trim().split(/\s+/).map(Number).forEach(n=>{if(!cur.v.includes(n))cur.v.push(n)});return}
    const [n,id,title,dur]=line.split("\t");V[+n]={n:+n,id,t:title,dur};cur.v.push(+n);
  });
  // the practice-plan-only videos aren't a playlist of their own
  const all=lists.filter(l=>l.id).concat(plans);
  all.forEach(l=>l.v=l.v.filter(n=>V[n]));
  const SECTIONS=["Curriculum games","Teaching the fundamentals","Skill drills","Warm-ups","Practice plans","Mojo games","At home","Player & coach instructionals","Life skills & values","Coaches Corner podcast"];
  window.JRNBA={V,lists:all,sections:SECTIONS,count:Object.keys(V).length};
})();
// Skill breakdowns (breakdowns.js) -> Jr. NBA video numbers that teach that skill.
window.JRNBA.bd={
  "Crossover":[664,319,699],
  "In-and-Out":[128,627,642,654,597],
  "Between the Legs":[129,628,634,643,669],
  "Behind the Back":[633,638,640,646],
  "Spin Move":[590],
  "Snatch-Back (Retreat)":[125,650,127,630],
  "Shot Fake":[131,611,610,414],
  "Jab Step":[145,576,572,629],
  "Pass Fake":[139,565,564],
  "Triple Threat":[585,365,471],
  "Front & Reverse Pivot":[582,581,700],
  "Jump Stop vs Stride Stop":[577,606,583],
  "Euro Step":[135,603,602],
  "Step-Through":[136,601,619],
  "Drop Step":[133,134,589,592,596],
  "Defensive Stance & Slide":[164,703,514,465],
  "Closeout":[161,518,515,530,704]
};
// Court drawing for each video. A video whose title matches a Courtside drill uses that drill's own diagram;
// the rest get the layout of the drill type the title describes. Talks and podcasts have no court drawing.
(function(){
const J=window.JRNBA, norm=s=>s.toLowerCase().replace(/\(.*?\)/g,"").replace(/\b(the|drill|game|fundamentals of|a|an)\b/g,"").replace(/&/g,"and").replace(/[^a-z0-9]+/g,"");
const RULES=[
 [/forward run|sprint-shuffle/,"lines"],
 [/free throw/,"ft"],[/form shoot|one-hand shoot|perfect shot|1-step form|military form/,"form"],[/shell/,"shell"],
 [/close ?out/,"closeout"],[/box out|rebound|tag & pursue|toss & get|self-toss/,"rebound"],[/high.?low/,"highlow"],
 [/outlet/,"outlet"],[/fast break|transition|outnumbered|3 on 1|3 on 2|2.on.1|full court 2 on 2|scoring duos/,"trans"],
 [/post|drop.?step|up & under|dunker|block to block|on the block|baseline drive/,"post"],
 [/screen|pick/,"screenAway"],[/curl|loop shooting|catch, turn/,"curl"],
 [/chase layup|chase-down/,"chase"],[/euro|layup|finish|mikan|step-in|spin step|jump through/,"layup"],
 [/star passing/,"star"],[/4 corner|4 corners|pass & follow|pass and follow/,"square"],[/weave|criss cross/,"weave3"],
 [/drive & kick|drive and kick|kick pass|help the helper|stunt|filling the corner|post spacing/,"help"],
 [/deny|backdoor|v-cut|get open|out cut|if fronted|give & go|open (and|&) decide/,"deny"],
 [/keep away|monkey|pass under pressure|5 pass|pound pass/,"monkey"],[/pass/,"pairs"],
 [/mirror|slide|stance|defens|tracing|jump to (the )?ball|ball up ball down|foot between|coach says/,"slides"],
 [/shoot|shot|three|around the world|knockout|bank on|pop-a-shot|golf|make it|baseketball|tic-tac|7 spot|buzzer/,"spots"],
 [/jab|attack|shot fake|pull-up|pull up/,"attack"],
 [/zig ?zag|full court|relay|gauntlet|moving|walking|running|walk to jog|line battles|over the line|road ?runner|cross the river|endzone/,"zigFull"],
 [/tag|sharks|freeze|chase|shield|steal|capture|pac-man|duck tails|lava|island|treasure|musical|jailbreak|battle|knock ?out|snake/,"box"],
 [/dribbl|crossover|cross|between|behind|wrap|figure 8|handling|pound|spider|in & out|retreat|pull-back|fingertip|slap|tap|roll|smack|toss and catch|scissors|juggl|2-ball|two-ball|two ball|cone/,"spread"],
 [/ladder|quick feet/,"ladder"],
 [/hop|jump|skip|carioca|lunge|squat|plank|bridge|march|stretch|kick|knee|ankl|pogo|heel|leg|burpee|push.?up|crunch|yoga|sprint|run|shuffle|bear|hinge|crawl|warm|row|punch|agility|balance|power|explosion|footwork|athletic|plyo|accel|cradle|skater|stair/,"lines"],
 [/pivot|jump stop|triple threat/,"spread"],
 [/1 on 1|2 on 2|3 on 3|4 on|5 on|scrimmage|king|rock paper|surprise|scramble|champions|switch up|up and back|stunt drivers|alley|one up|perfect possession|minute to win|staying power|closing time|more to score|good shot/,"cut"],
 [/circle|hot potato|name game|tunnel|hungry|pattern|red light|land, air|construction|mascot|detective|flying|hit the cone|basketball tennis|globetrotters|space|ping pong|up in the air|diamond|gates|pass the rock|frequent/,"spread"]
];
const TALK=/podcast|coaches corner|life skills|values|respect|guidelines|mentality/i;
const drills=()=>window.DRILLS||[];
let byName=null;
J.drillFor=v=>{if(!byName){byName={};drills().forEach(d=>byName[norm(d.n)]=d)}return byName[norm(v.t)]||null};
J.secOf=v=>{const l=J.lists.find(l=>l.v.includes(v.n)&&l.sec!=="Practice plans");return l?l.sec:""};
J.tplFor=v=>{
  if(v.tpl!==undefined)return v.tpl;
  const sec=J.secOf(v), t=v.t.toLowerCase();
  if(TALK.test(sec)||/^s\d e\d|episode|trailer|"how to"|workout with|work from home|panel|coach of the year|spelling|welcome|compliment|know your team|teamwork carry|at home 3|clip|on (ball handling|defense|offense|rebounding|shooting|conditioning|passing|man)|teaches|rick carlisle|steve clifford|brett brown|terry stotts|how to play|guidelines|benefits|rest and recovery|nutrition|leadership|setting goals|have fun|sportsmanship|confidence|positions|relationships|referee|officiating|mentoring|stay active|stay at home|3-shot challenge|three point contest/.test(t))return v.tpl=null;
  const r=RULES.find(([re])=>re.test(t));return v.tpl=r?r[1]:"spread";
};
// what to draw: {n,c,tpl} for drawDiagram, or null for a talk
J.diagramFor=v=>{if((window.PLAYS||{})["Jr. NBA: "+v.t])return {n:"Jr. NBA: "+v.t,c:"handle"};const d=J.drillFor(v);if(d)return d;const tpl=J.tplFor(v);return tpl?{n:"Jr. NBA: "+v.t,c:"handle",tpl}:null};
})();

// Written steps (short rewording of the video descriptions; only these 24 warm-ups had steps). Others: watch the video.
window.JRNBA.desc={
"fV0UEY0v-zQ": "How: hold a forearm plank, elbows under shoulders, and raise one leg at a time, slowly. | Cues: flat back, tight core, look at your hands. | Ages 12-18",
"hQMBGQ8F1vw": "How: march across the gym with straight legs, kicking each foot up toward the opposite outstretched hand. | Cues: stay tall, tight core, look ahead. | Ages 12-18",
"j1RqebaRRoc": "How: travel sideways across the court, crossing one leg in front, then behind. | Cues: stay tall, tight core, look ahead. | Ages 12-18",
"WCeq2RqUyEs": "How: jump forward a few feet, stick the landing, pause, then go again. | Cues: quiet landing, hips back, knees over ankles. | Ages 12-18",
"pP0CLXJk4KQ": "How: bound sideways from one leg to the other, pausing on each landing. | Cues: quiet landing, hips back, knee over ankle. | Ages 12-18",
"HNUIn5ckRK8": "How: balance on one leg, rise onto the toes, hold a second, lower slowly. Do both sides. | Cues: stay tall, tight core. | Ages 12-18",
"1D9BKpL8Ap0": "How: skip the length of the court and back, driving opposite arm and leg. | Cues: stay tall, tight core, look ahead. | Ages 12-18",
"FQEnPzE2lSg": "How: run a few metres, brake to a full stop in 3 or 5 steps, hold an athletic stance, repeat. | Cues: slow down under control, hips back, knees over ankles. | Ages 12-18",
"HnCEo365xTQ": "How: jump and half-turn in the air, land, then jump back the other way. | Cues: hips back on landing, knees over ankles. | Ages 12-18",
"tRBlyW2PvgE": "How: from a bridge on your back, take small steps out with the feet, then back in. | Cues: keep hips high, tight core. | Ages 12-18",
"RhLTGRQS-6A": "How: lie on your back, knees bent, feet flat. Raise the hips and hold. | Cues: tight core. | Ages 12-18",
"n5bfrsIS7xI": "How: feet hip-width, rise onto the balls of both feet, hold a second, lower slowly. | Cues: even pressure on both feet, stay tall. | Ages 12-18",
"xBN1BD6EkR0": "How: dip to a quarter squat, jump, land back in the quarter squat, reset. Do some at 25% effort and some at 75%. | Cues: quiet landing, hips back, chest up. | Ages 12-18",
"PyemocnNNDo": "Equipment: a ball each. | How: dribble forward on a 45-degree angle, cut to the opposite angle after a few metres, and zigzag across the court. | Cues: body in one straight line. | Ages 12-18",
"tio1lxT6btM": "Equipment: a ball each. | How: dribble forward a few metres, pick up the ball, jump stop into triple threat. Repeat up and down the court. | Cues: knees in line with feet, hips back, chest up. | Ages 12-18",
"IZOr_KlbdJ4": "Setup: one hand on a wall. | How: swing one leg side to side across the body, then change legs. | Cues: stay tall, tight core. | Ages 12-18",
"r-hxwV2lAPw": "How: from a quarter squat, shuffle one way by pushing off the trailing foot. Go back the other way after a few shuffles. | Cues: toes forward, hips back. | Ages 12-18",
"hlFsaJbC1Co": "How: side plank on one elbow with feet stacked, hips up and top arm pointing to the ceiling. Do both sides. | Cues: straight line from feet to head. | Ages 12-18",
"xJtMbq9GTHg": "How: on one leg, hop forward over an imaginary line and back. Change legs. | Cues: quiet landing, hips back, chest up. | Ages 12-18",
"PuS_5iDVMA0": "Setup: teams of about 5, one ball per team, players spaced from baseline to baseline (baselines, free-throw lines, halfway). | How: sprint to the next teammate and tag them to go. After two sprints each, do two side-shuffle rounds (one facing each way), then one round dribbling. | Ages 9-11",
"1b2BtoW0Ouo": "Setup: players along the baseline, coach at halfway. | How: hopscotch up the court and back, going one foot, two feet, other foot, two feet. | Cues: quiet, controlled landings. | Variation: play it as red light, green light. | Ages 9-11",
"zGd3FEuPtxY": "Setup: pairs facing each other across a line, cones between pairs. | How: one player leads along the line (run, backpedal, shuffle, jump) and the partner copies. | Ages 8 and under",
"X0ofzWjoJbk": "Equipment: 1-4 balls. | How: one tagger, with 1-4 rescuers who each dribble a ball. Tagged players freeze until a rescuer dribbles over and hands them the ball, then those two swap roles. Change the tagger about every minute. | Ages 8 and under",
"1and9mtxngo": "Setup: players along the baseline, coach at halfway. | How: on the coach's whistle or clap, jump off and onto two feet, reaching halfway in as few jumps as possible. Come back hopping on alternate legs. | Cues: soft landings matter more than distance. | Ages 8 and under"
};
