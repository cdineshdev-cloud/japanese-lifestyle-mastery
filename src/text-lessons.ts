import type { Lesson } from './App';

export const TEXT_ONLY_LESSONS: Lesson[] = [
  {
    "id": "kento-print-registration",
    "category": "art",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Kentō",
    "kanji": "見当",
    "pronunciation": "ken-tō",
    "title": {
      "en": "Kentō: Line up two colour passes",
      "ta": "கென்தோ: இரண்டு வண்ண அடுக்குகளைச் சீரமைப்பது",
      "tanglish": "Kentō: Rendu colour pass-ai align pannunga"
    },
    "summary": {
      "en": "Predict what happens when a sheet pivots around a corner, then test how a second guide stops the pivot.",
      "ta": "ஒரு மூலையில் வைத்த தாள் திரும்பினால் என்ன ஆகும் என்று கணித்து, இரண்டாவது வழிகாட்டியால் அதை நிறுத்திப் பாருங்க.",
      "tanglish": "Corner mattum pidichaa sheet thirumbumaa nu predict panni, second guide vechu test pannunga."
    },
    "englishExplanation": "Registration means placing the sheet in the same spot for each colour. In Japanese woodblock printing, the L-shaped kagi kentō seats the corner. The straight hikitsuke kentō gives the same bottom edge a second place to rest. A desk model shows why the extra contact helps: hold one corner point with a finger, without seating it in the L. If the far end swings 3 mm, the marks can miss there even though the corner stayed still. A finger on one point is not a seated L-guide.",
    "tamilExplanation": "ஒவ்வொரு வண்ணத்தையும் அச்சிடும்போது தாளை அதே இடத்தில் வைப்பதுதான் registration. L வடிவ காகி கென்தோவில் மூலையைப் பொருத்துவார்கள். ஹிகித்சுகே கென்தோ அதே கீழ் ஓரம் தங்குவதற்கான இரண்டாவது இடம். ஒரு மூலைப் புள்ளியை மட்டும் விரலால் பிடித்துப் பாருங்க; L வடிவ வழிகாட்டியில் தாளைப் பொருத்த வேண்டாம். எதிர் முனை 3 மி.மீ. நகர்ந்தால், மூலை அசையாவிட்டாலும் அங்கே வண்ணக் குறிகள் விலகலாம். ஒரு புள்ளியைப் பிடிப்பதும், மூலையை L வடிவத்தில் பொருத்துவதும் ஒன்றில்லை.",
    "tanglishExplanation": "Ovvoru colour pass-layum paper-ai adhe idathula vaikkaradhu registration. L-shaped kagi kentō-la corner seat aagum. Straight hikitsuke kentō adhe bottom edge-ku second contact kudukkum. Desk example-la L-la seat pannaama oru corner point-ai finger-la mattum hold pannunga. Far end 3 mm move aanaa, corner move aagaamale andha side-la marks miss aagalaam. One point-ai hold panradhu, L-guide-la corner-ai seat panradhu onnu illa.",
    "historicalBackground": "In multicolour Japanese woodblock printing, printers used registration marks to place a sheet consistently across impressions. Musashino Art University describes the corner and straight guides and also distinguishes guides cut into the block from guides on a separate support.",
    "whyItExists": "Matching one point does not necessarily match the direction of an edge. Repeatable placement requires both.",
    "realLifePractice": "Align two paper passes on a desk before trying to align several colours.",
    "scienceAndPsychology": "Keep the same sheet, pointer and target for both trials. Compare one-point contact with seating the corner and the straight guide together. This shows that a fixed point alone does not fix an edge direction; it does not isolate the effect of the straight guide from the L-guide.",
    "mythVsReality": {
      "myth": "If one corner point lines up, the whole sheet must line up.",
      "reality": "A fixed point alone still allows the sheet to turn. In the printing setup, seat the L-shaped corner and check that the same bottom edge meets the separate straight guide."
    },
    "practicalBenefits": [
      "Diagnose coloured outlines that look doubled.",
      "Explain exactly what the second guide controls."
    ],
    "realLifeStory": "Fictional scene: Nila matches the lower-right corner twice, but the green mark leaves a crescent at the left. She stops blaming her pencil and checks which paper edge moved.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Kentō — Trace what changes",
      "nodes": [
        "Seat one corner",
        "Settle the same edge against its guide",
        "Mark the second pass",
        "Compare the two marks"
      ],
      "caption": "Corner locates the paper; the edge guide controls the angle."
    },
    "indianAdaptation": "Use a paper offcut, a pencil and removable tape. This flat-paper model is not a claim that the exercise reproduces historical Japanese printing.",
    "stepByStep": [
      "On a scrap backing card, make an L-stop at the lower right and a second raised tape stop along the same bottom edge. Seat the sheet against both; circle its right-corner position on the backing.",
      "Make a target dot near the left end of the sheet. Set a ruler's tip over the dot and tape the other end of the ruler to the backing so the pointer cannot move.",
      "Lift and reposition the sheet so just the corner point matches the circle, without seating the L-stop. Hold the point still and turn the far end slightly away from the stops. Mark where the fixed pointer now falls on the sheet.",
      "Reseat the sheet against both guides. Mark the pointer's location in a different colour. Compare each new mark with the original target. If the second mark still misses, check the pointer and whether the same bottom edge meets both guides."
    ],
    "twoMinuteExercise": {
      "title": "Find the pivot",
      "instruction": "Hold one corner point with a finger, without pressing the sheet against either stop. Rotate gently. Name the point that stayed put and the edge that moved."
    },
    "challenges": {
      "daily": "Repeat with the corner on the other side. Predict which end drifts before moving the paper.",
      "weekly": "Try a new paper size. Sketch the guides and explain what they do without looking at the lesson."
    },
    "commonMistakes": [
      "Treating a finger on one point as the same as seating the sheet against the entire L-guide.",
      "Moving the target pointer between passes or letting the paper sit against a different edge."
    ],
    "limitations": "This is a dry, desk-based alignment exercise, not an authentic printmaking demonstration. No cutting tools or inks are needed.",
    "reflectionQuestions": [
      "Why can right-side alignment coexist with a left-side misprint?",
      "With a wider sheet and the same visible rotation, which end makes the error easier to see?"
    ],
    "memoryTechnique": "Corner says where; edge says which way.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Kagi Kento and Hikitsuke Kento",
        "creator": "Musashino Art University"
      }
    ],
    "citations": [
      {
        "title": "Kagi Kento and Hikitsuke Kento",
        "author": "Musashino Art University",
        "year": "n.d.",
        "note": "Explains the function and usual placement of the corner and edge guides.",
        "url": "https://art-design-glossary.musabi.ac.jp/kagi-kento-and-hikitsuke-kento/"
      },
      {
        "title": "Uchi Kento and Soto Kento",
        "author": "Musashino Art University",
        "year": "n.d.",
        "note": "Distinguishes in-block marks from guides on a separate support.",
        "url": "https://art-design-glossary.musabi.ac.jp/uchi-kento-soto-kento/"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "temaedori-buy-for-soon",
    "category": "lifestyle",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Temaedori",
    "kanji": "てまえどり",
    "pronunciation": "te-ma-e-do-ri",
    "title": {
      "en": "Temaedori: Choose for when you’ll use it",
      "ta": "தெமாஎதொரி: எப்போது பயன்படுத்துவோம் என்று பார்த்து வாங்குவது",
      "tanglish": "Temaedori: Eppo use pannuvomo adha paathu choose pannunga"
    },
    "summary": {
      "en": "Use the planned day and label together, instead of picking the closest pack blindly.",
      "ta": "முன்னால் இருக்கும் பொதியை அப்படியே எடுக்காமல், பயன்படுத்தும் நாளையும் லேபிளையும் சேர்த்துப் பாருங்க.",
      "tanglish": "Front pack-a blind-a edukkaama, use panra day-um label-um serthu paarunga."
    },
    "englishExplanation": "Consider a suitable front-shelf pack when you’ll use it soon. Read the words beside the date. Japan’s 消費期限 means use-by: do not use it after that date. 賞味期限 means best-before: it describes expected quality, not the same safety cutoff. Both assume an unopened pack stored as directed. A Wednesday use-by pack can fit a Tuesday meal, not a Friday meal.",
    "tamilExplanation": "சீக்கிரம் பயன்படுத்தும் உணவுக்கு முன்புறத்திலுள்ள பொருத்தமான பொதியைப் பாருங்கள். 消費期限 என்பது use-by; அந்தத் தேதிக்குப் பிறகு பயன்படுத்தாதீர்கள். 賞味期限 என்பது best-before; அது எதிர்பார்க்கப்படும் தரத்தைக் குறிக்கிறது, அதே பாதுகாப்பு வரம்பை அல்ல. இரண்டு தேதிகளும் திறக்கப்படாத, லேபிளில் சொன்னபடி சேமித்த பொதிக்குப் பொருந்தும். புதன் use-by என்றால் செவ்வாய்க்குப் பொருந்தலாம், வெள்ளிக்குப் பொருந்தாது.",
    "tanglishExplanation": "Seekiram use panra food-ku front-la irukkura suitable pack-a paarunga. 消費期限 na use-by; andha date-kku appuram use pannaadheenga. 賞味期限 na best-before; adhu expected quality pathi, adhe safety cutoff illa. Rendu dates-um pack open pannaama, sonna maari store panninaa dhaan apply aagum. Wednesday use-by na Tuesday-ku fit aagalaam, Friday-ku fit aagaadhu.",
    "historicalBackground": "Japan’s Ministry of Agriculture, Forestry and Fisheries describes a joint awareness campaign with other government bodies and the retail industry. Its English policy material frames the choice around food that will be eaten soon.",
    "whyItExists": "A pack nearer its sales deadline has less time to sell. Selecting it when it fits your existing plans can give that specific pack a chance to be used.",
    "realLifePractice": "Before leaving home, note one item you already need and the day you expect to use it. At the shelf, check whether any candidate fits.",
    "scienceAndPsychology": "Compare two scenarios by changing only the planned use day. An observed choice is not evidence that one purchase reduced store-wide waste.",
    "mythVsReality": {
      "myth": "The front pack is always the most suitable, or the campaign tells shoppers to ignore dates.",
      "reality": "Position is a clue. The planned day, package condition, storage and the actual label determine whether to choose it."
    },
    "practicalBenefits": [
      "Avoid automatically reaching to the back.",
      "Screen a choice against a use plan before purchasing."
    ],
    "realLifeStory": "Fictional scene: Arun is buying an item for Friday, not tonight. He sees an earlier date at the front, checks his plan, and chooses a suitable date instead of applying the rule blindly.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Temaedori — Trace what changes",
      "nodes": [
        "Do I need it?",
        "When will I use it?",
        "Does the label and condition fit?",
        "Choose only a suitable pack"
      ],
      "caption": "A ‘no’ at any check means keep looking or skip the purchase."
    },
    "indianAdaptation": "Practice with written sample labels first. On a real trip, follow the local label and storage directions rather than assuming Japanese and Indian date labels have identical meanings.",
    "stepByStep": [
      "Draw two mock product labels: front uses Wednesday and back uses Saturday; mark both intact and following the same storage instructions.",
      "For Tuesday, choose the first suitable pack and explain the date relationship.",
      "Change only the intended day to Friday and restart the line of reasoning.",
      "Now say you already have enough at home. A correct response is not to buy either mock pack."
    ],
    "twoMinuteExercise": {
      "title": "Same date, different label",
      "instruction": "On two mock cards write Wednesday. Label one use-by and one best-before. For a Friday meal cross out the use-by card. On the other write ‘quality date, not proof of safety.’ Explain why neither printed date settles the question once a pack is opened."
    },
    "challenges": {
      "daily": "Before one normal shopping decision, state the planned use day out loud.",
      "weekly": "Try a new date pair in a paper scenario. Explain what changes if the front pack is damaged."
    },
    "commonMistakes": [
      "Mistaking shelf order for date order.",
      "Buying extra because products at the front might otherwise go unsold."
    ],
    "limitations": "This is a shopping decision exercise, not a food safety determination. Never buy a product past a use-by date for this practice. Follow date, packaging and storage instructions; if unclear, skip that product.",
    "reflectionQuestions": [
      "Does the front pack still fit if your meal moves from Tuesday to Friday?",
      "When do both choices become unnecessary?"
    ],
    "memoryTechnique": "Need, day, label, condition. Front is only a clue.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Temaedori campaign materials",
        "creator": "Japan Ministry of Agriculture, Forestry and Fisheries"
      }
    ],
    "citations": [
      {
        "title": "Temaedori campaign materials",
        "author": "Japan Ministry of Agriculture, Forestry and Fisheries",
        "year": "n.d.",
        "note": "Official joint campaign about choosing a suitable product toward the front.",
        "url": "https://www.maff.go.jp/j/shokusan/recycle/syoku_loss/temaedori.html"
      },
      {
        "title": "Promoting Temaedori, p. 27",
        "author": "Japan Ministry of Agriculture, Forestry and Fisheries",
        "year": "n.d.",
        "note": "Frames the recommendation for items to be consumed soon; does not quantify our example.",
        "url": "https://www.maff.go.jp/e/policies/env/attach/pdf/frecycle-6.pdf#page=27"
      },
      {
        "title": "Expiration date labelling (Best-Before, Use-By)",
        "author": "Japan Consumer Affairs Agency",
        "year": "n.d.",
        "note": "Japanese date-label distinctions and storage assumptions.",
        "url": "https://www.caa.go.jp/en/policy/food_labeling/pdf/food_labeling_cms201_200109_01.pdf"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "kanban-pull-replenishment",
    "category": "skills",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Kanban",
    "kanji": "かんばん",
    "pronunciation": "kan-ban",
    "title": {
      "en": "Kanban: Let use trigger replenishment",
      "ta": "கன்பான்: பயன்படுத்திய அளவுக்கே மீண்டும் நிரப்புவது",
      "tanglish": "Kanban: Use aanadhum mattum replenish pannunga"
    },
    "summary": {
      "en": "Use a card to request one replacement batch. Test exactly when a three-slip spare stops covering the wait.",
      "ta": "ஒரு அட்டை மூலம் ஒரு தொகுப்பைக் கேளுங்கள். மூன்று சீட்டுகள் கொண்ட இருப்பு எவ்வளவு நேரம் போதும் என்று சோதியுங்கள்.",
      "tanglish": "Oru card-la one refill batch request pannunga. Moonu spare slips evlo wait cover pannum-nu test pannunga."
    },
    "englishExplanation": "A replenishment kanban asks for a replacement after something is used. Toyota describes the later process taking parts it needs and the earlier process replacing them. Try a small desk model. As soon as bundle A is empty, send one card for three slips; bundle B still has three. Use one spare slip per round. If the refill arrives after three waiting rounds, you have a slip for each round. If it arrives after four waiting rounds, the fourth round has no slip. The card is still pending in both cases; the difference is how long the spare must last.",
    "tamilExplanation": "பயன்படுத்திய பொருளை மீண்டும் நிரப்பக் கேட்கும் குறிப்பு தான் replenishment kanban. Toyota விளக்கத்தில் அடுத்த கட்டம் தேவையான பாகங்களை எடுத்துக்கொள்ளும்; முந்தைய கட்டம் எடுத்த அளவை நிரப்பும். மேசைப் பயிற்சியில் A தொகுப்பு காலியானதும் மூன்று சீட்டுகள் கேட்டு ஓர் அட்டையை அனுப்புங்க. B-ல் இன்னும் மூன்று சீட்டுகள் உண்டு. ஒவ்வொரு சுற்றிலும் ஒரு சீட்டு எடுங்க. மூன்று காத்திருப்புச் சுற்றுகளுக்குப் பிறகு நிரப்பினால் இருப்பு போதும். நான்கு சுற்றுகள் காத்திருந்தால் நான்காவது சுற்றில் சீட்டு கிடைக்காது. இரண்டு நிலையிலும் அட்டை நிலுவையில் இருக்கும்; மாறுவது காத்திருக்கும் நேரம்.",
    "tanglishExplanation": "Use panna porula refill panna kekkura signal dhaan replenishment kanban. Toyota pull-la next process thevaiyana parts-a edukkum; previous process edutha alava refill pannum. Namma desk model-la A kaali aana udane 3 slips-ku one card anuppunga. B-la 3 spare slips irukku. Round-ku one slip edunga. 3 waiting rounds-ku appuram refill vandhaa stock podhum. 4 rounds wait aanaa, fourth round-la slip kidaikkaadhu. Rendu case-layum card pending dhaan; wait time mattum maarudhu.",
    "historicalBackground": "Toyota’s explanation places kanban cards in its Just-in-Time pull system. This desk exercise abstracts one signal and a spare bundle; it does not describe every Toyota card, batch rule or digital system.",
    "whyItExists": "An agreed signal connects observed usage to one replenishment quantity instead of relying on a guess or unlimited top-ups.",
    "realLifePractice": "Model one low-stakes stationery item with two labelled pockets before considering any real restocking routine.",
    "scienceAndPsychology": "This comparison changes the delivery wait only. Keep starting spare stock, demand and refill quantity constant. Record separately whether a card is pending and whether you can fill a request. One shortage in a toy trial is an illustration, not a real inventory forecast.",
    "mythVsReality": {
      "myth": "Any list of tasks or coloured sticky notes is the replenishment mechanism explained here.",
      "reality": "This mechanism has a trigger, an amount and closure. The card alone is not the parts, an error-proofing guarantee, or evidence that the spare exists."
    },
    "practicalBenefits": [
      "Trace who requests what, when and why.",
      "Recognize a duplicate request or absent spare."
    ],
    "realLifeStory": "Fictional scene: Ravi adds a second refill card because the first card hasn’t returned. His sister points to the first card in the pending slot; they count the spare slips before deciding what to do.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Kanban: separate the request and the stock",
      "nodes": [
        "Pocket A is empty → send one card for three slips",
        "While pending → cover one request per round from pocket B",
        "At the start of the chosen arrival round → refill A and close the card",
        "If a request cannot be filled before arrival → mark one shortage"
      ],
      "caption": "Pending means a request exists. It does not mean another slip is available."
    },
    "indianAdaptation": "Use used-envelope pockets and six paper slips at a Tamil Nadu study desk. Avoid items where running out could have serious consequences.",
    "stepByStep": [
      "Label two envelopes A and B. Put three slips in each. Write one card: ‘Refill A with three’. Empty A and put the card in Pending once. This is the starting position for both trials.",
      "Trial 1: Call out rounds 1 through 4. At the beginning of round 4, put three slips into A and close the card. In each round, use one slip, from B before arrival and from A after arrival. Record what happens each round.",
      "Reset to empty A, three in B and one pending card. Trial 2: Move the delivery to the start of round 5. Keep demand at one slip per round. If no slip is available, say or write ‘shortage’ instead of using a slip or sending a duplicate card.",
      "Compare round 4: Trial 1 fills the request from A; Trial 2 cannot. Explain what changed, and point to separate evidence for the pending card and available stock."
    ],
    "twoMinuteExercise": {
      "title": "Which round runs out?",
      "instruction": "Without drawing a table, write or say ‘B has 3, 2, 1, 0’ as requests are filled in rounds 1 through 3. A is still empty. The refill arrives at the start of round 5. Name the first round with no slip and explain what the pending card does not prove."
    },
    "challenges": {
      "daily": "Repeat with a five-slip bundle and state which number changed and which rule stayed.",
      "weekly": "Draw the flow from memory and explain what to check when stock runs out before the refill arrives."
    },
    "commonMistakes": [
      "Sending a replacement ahead of the agreed trigger.",
      "Sending the same request twice while its card is pending.",
      "Assuming delivery is automatic because the card moved."
    ],
    "limitations": "This is a toy model for replaceable stationery, not a recommendation to run down essential supplies. Real inventory needs lead-time, variability and supplier checks.",
    "reflectionQuestions": [
      "If the refill arrives at the start of round 4, can that round's request be filled? Where does the slip come from?",
      "If arrival moves to round 5 without changing demand, what evidence shows a shortage rather than just a pending request?"
    ],
    "memoryTechnique": "Use → signal → spare → refill. Track the card and the stock separately.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Toyota Virtual Plant Tour: Toyota Production System",
        "creator": "Toyota Motor Corporation"
      }
    ],
    "citations": [
      {
        "title": "Toyota Virtual Plant Tour: Toyota Production System",
        "author": "Toyota Motor Corporation",
        "year": "n.d.",
        "note": "Primary explanation of downstream pull and kanban coordination.",
        "url": "https://global.toyota/en/company/plant-tours/production-system/"
      },
      {
        "title": "Toyota Production System",
        "author": "Toyota Motor Corporation",
        "year": "n.d.",
        "note": "Defines Just-in-Time as a system goal; does not imply that a generic board is equivalent.",
        "url": "https://global.toyota/en/company/vision-and-philosophy/production-system/"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "engawa-threshold-zones",
    "category": "art",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Engawa",
    "kanji": "縁側",
    "pronunciation": "en-ga-wa",
    "title": {
      "en": "Engawa: Read the edge between room and outside",
      "ta": "எங்காவா: அறைக்கும் வெளிக்கும் இடையிலான பகுதியைப் புரிந்துகொள்வது",
      "tanglish": "Engawa: Room-ukkum outside-ukkum naduvula irukkura edge"
    },
    "summary": {
      "en": "Draw the room edge and trace how a covered passage changes the route to the outside.",
      "ta": "அறையின் ஓரத்தை வரைந்து, மூடப்பட்ட ஓரநடை வெளிக்குச் செல்லும் பாதையை எப்படி மாற்றுகிறது என்று பாருங்க.",
      "tanglish": "Room edge-a draw panni, covered passage outside pora route-a eppadi maathudhunu trace pannunga."
    },
    "englishExplanation": "An engawa is a passage or veranda along the edge of a room. Read the layout before naming it: follow the room, sliding screen, narrow passage and open yard in that order. Now close the screen in the drawing. The direct route from the room is blocked, but the passage does not disappear. A close-up of wooden boards is not enough: ask for a wider view that shows whether the strip adjoins the room. A blocked direct route is not proof that the passage is unreachable. If the plan shows a separate opening onto it, trace that route separately. If the drawing cuts off both ends, mark other access unknown.",
    "tamilExplanation": "எங்காவா என்பது அறையின் ஓரத்தில் செல்லும் வராண்டா அல்லது நடைப்பகுதி. முதலில் அமைப்பைப் பாருங்க: அறை → நகரும் திரை → குறுகிய நடைப்பகுதி → திறந்த முற்றம். இப்போது படத்தில் திரையை மூடுங்க. அறையிலிருந்து நேராகச் செல்ல முடியாது; ஆனால் நடைப்பகுதி அங்கேயே இருக்கும். மரப்பலகைகளை மட்டும் காட்டும் படம் போதாது. நடைப்பகுதி அறையை ஒட்டியுள்ளதா என்று பார்க்க அகலமான படத்தைக் கேளுங்க. நேர்வழி மூடியதால் நடைப்பகுதிக்குச் செல்லவே முடியாது என்று சொல்ல முடியாது. வரைபடத்தில் வேறு திறப்பு தெரிந்தால் அந்த வழியைத் தனியாகக் குறியுங்கள். இரு முனைகளும் படத்தில் தெரியாவிட்டால், மாற்றுவழி இருக்கிறதா என்று தெரியாது.",
    "tanglishExplanation": "Engawa-na room edge-la odra veranda illa passage. Layout-la room → sliding screen → narrow passage → open yard-nu trace pannunga. Ippo drawing-la screen-ai moodunga. Room-lendhu direct route block aagum; passage anga dhaan irukkum. Wood board close-up mattum podhaadhu. Passage room-ai ottiyirukkaa-nu paakka wide view kelunga. Direct route moodiyirundhaa passage-ku poga mudiyavenu artham illa. Plan-la vera opening therinja, andha route-a thaniyaa trace pannunga. Rendu ends-um theriyalainaa, vera vazhi irukkaanu theriyadhu.",
    "historicalBackground": "JapanGov describes engawa along traditional houses and the projecting eaves that shelter examples of it. Osaka’s cultural-property guide documents a real board-lined corridor alongside three rooms in the Masaki Memorial House.",
    "whyItExists": "The interval gives a building edge its own uses, such as passage or a pause near the outside, instead of treating the room and yard as the only two places.",
    "realLifePractice": "Use three evidence labels: visible, inferred, and unknown. In a close-up, the boards are visible, a passage is possible, and its relationship to the room is unknown until you see the wider layout.",
    "scienceAndPsychology": "Treat each opening as a route between two places. Closing one opening removes that route in the sketch; it does not remove other routes or establish what is beyond the frame.",
    "mythVsReality": {
      "myth": "Any wooden deck, or any gap called ma, is an engawa.",
      "reality": "Study its placement and function. A freestanding deck is not a room-edge passage just because its boards look similar."
    },
    "practicalBenefits": [
      "Read a Japanese house example from both plan and side view.",
      "Explain what changes when a moveable boundary closes."
    ],
    "realLifeStory": "Fictional scene: Janani sees a wooden deck in a photo and calls it an engawa. On the simple plan she discovers the deck stands across the yard, while the narrow room-side strip is the candidate.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Engawa — Trace what changes",
      "nodes": [
        "Room",
        "Opening or screen",
        "Covered room-edge passage",
        "Outside"
      ],
      "caption": "This diagram depicts one configuration. Draw the eave above the strip in a side view, not as another floor zone."
    },
    "indianAdaptation": "Compare a veranda you know with the diagram. The two may share a transition function without sharing the same building history or name.",
    "stepByStep": [
      "In plan view, draw a large room rectangle with a screen opening at one edge. Add a narrow strip along that edge and label the open space beyond it Yard.",
      "Draw a separate side view and mark the eave above the narrow strip. Trace where a person pauses between the room and the yard.",
      "Close only the screen in your drawing. Mark which arrow from the room is blocked, and check which physical zones remain.",
      "Add a freestanding deck across the yard. Explain in one sentence why its material is not enough to make it the same feature."
    ],
    "twoMinuteExercise": {
      "title": "One closed screen, two possible routes",
      "instruction": "Compare two fictional drawings. A shows a closed room screen and an open side gate from the yard onto the strip. B shows the same closed screen but crops out both ends of the strip. In A, can someone already in the yard reach the strip? Yes, by the marked gate. In B, can we say there is no other way in? No; the ends are outside the drawing. In both, can they cross directly from the room through the closed screen? No."
    },
    "challenges": {
      "daily": "Sketch the three zones from memory and identify the position of the eave.",
      "weekly": "Try one new plan or building photo. State one detail you can verify and one you can’t infer without a plan."
    },
    "commonMistakes": [
      "Classifying a deck from timber rather than location.",
      "Confusing the overhead eave with the floor strip.",
      "Assuming every Japanese home has this layout."
    ],
    "limitations": "Examples vary by building, period and region. This is a drawing and observation exercise, not structural, accessibility or construction guidance.",
    "reflectionQuestions": [
      "What can you honestly label unknown in Photo A?",
      "What changes in Photo B when the sliding screen closes? What stays in place?",
      "Which visible line proves an alternate route in A? Which missing evidence keeps B uncertain?"
    ],
    "memoryTechnique": "A closed way is not every way. Trace, then label unknown.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Traditional Wisdom and Technology Thriving in Modern Life",
        "creator": "Government of Japan"
      }
    ],
    "citations": [
      {
        "title": "Traditional Wisdom and Technology Thriving in Modern Life",
        "author": "Government of Japan",
        "year": "2020",
        "note": "Explains the relationship of engawa and eaves in examples of traditional houses.",
        "url": "https://www.japan.go.jp/tomodachi/2020/summer2020/traditional_wisdom_and_technology.html"
      },
      {
        "title": "Masaki Memorial House, main building",
        "author": "Osaka Bunkazai Navi",
        "year": "n.d.",
        "note": "A documented example in which three rooms are arranged along a board-lined engawa.",
        "url": "https://osaka-bunkazainavi.org/en/bunkazai/%E6%AD%A3%E6%9C%A8%E8%A8%98%E5%BF%B5%E9%82%B8%E3%80%80%E4%B8%BB%E5%B1%8B%E3%80%80%E4%B8%AD%E9%96%80%E3%80%80%E8%85%B0%E6%8E%9B%E5%BE%85%E5%90%88"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    id: 'sento-wash-before-shared-soak', category: 'social', priority: 'Useful', durationMin: 7, jpName: 'Sentō', kanji: '銭湯', pronunciation: 'sen-tō',
    title: { en: 'Sentō: Wash first, soak second', ta: 'செந்தோ: முதலில் கழுவுங்க, பிறகு தொட்டியில் இறங்குங்க', tanglish: 'Sentō: First wash pannunga, appuram soak pannunga' },
    summary: { en: 'Tell the washing station and the shared soaking pool apart before your first visit.', ta: 'முதல் முறை போகும்போது, கழுவும் இடம் எது, எல்லாரும் பயன்படுத்தும் தொட்டி எது என்று தெரிஞ்சுக்கோங்க.', tanglish: 'First visit-la wash panra idam vera, shared soak pool vera-nu identify pannunga.' },
    englishExplanation: 'In a sentō, a Japanese public bathhouse, the washing station and the soaking pool have different jobs. At the station, wash and rinse off before getting into the shared pool. Keep your towel out of the pool water. Picture a visitor who finishes washing but still has soap lather on one elbow: the next step is to rinse at the station, not to rinse in the pool. A nice-looking tub is not a second washing station.',
    tamilExplanation: 'செந்தோ என்பது ஜப்பானியப் பொதுக் குளியலிடம். அங்கே உடலைக் கழுவும் இடத்துக்கும், எல்லாரும் உட்காரும் தண்ணீர்த் தொட்டிக்கும் தனித்தனி வேலை. முதலில் கழுவும் இடத்திலேயே சோப்பு நுரையை முழுசாகக் கழுவுங்க. பிறகுதான் பொதுத் தொட்டியில் இறங்கணும். துண்டைத் தொட்டித் தண்ணீரில் நனைக்காதீங்க. முழங்கையில் நுரை இருந்தால், தொட்டிக்குள் போய்க் கழுவாமல் குழாயிலேயே கழுவுங்க.',
    tanglishExplanation: 'Sentō-na Japanese public bathhouse. Wash station-la body wash panni soap full-aa rinse pannunga. Appuram shared pool-la soak pannalaam; towel-a pool water-kulla vidaadheenga. Elbow-la soap foam therinjaa, next step pool-la iranguradhu illa: station-la rinse-a mudikkaradhu.',
    historicalBackground: 'GO TOKYO describes sentō as neighbourhood public baths. In Tokyo they became more common when many households lacked bathing facilities after the Second World War. People also used them to meet neighbours. A sentō is a public bathhouse, not necessarily a natural hot spring.',
    whyItExists: 'A separate washing area keeps soap and the washing process out of water used by other visitors.',
    realLifePractice: 'Read the venue rules before entering and ask staff if you cannot identify the washing station.',
    scienceAndPsychology: 'This is a shared-space design example: one station handles washing and a separate pool handles soaking. It is not a lesson on health effects.',
    mythVsReality: { myth: 'If I am about to rinse, stepping into the pool is fine.', reality: 'Finish rinsing at the washing station before you enter the shared pool.' },
    practicalBenefits: ['Put the first-visit steps in the right order.', 'Recognise which action belongs in each area.'],
    realLifeStory: 'Fictional scene: At the edge of the pool, Ravi spots a white patch of lather on his elbow. He goes back to the faucet, rinses it away, and returns with his towel out of the water.',
    diagramType: 'stages', diagramData: { title: 'Two areas, two jobs', nodes: ['Washing station', 'Rinse completely', 'Shared pool', 'Keep towel out'], caption: 'Finish washing and rinsing before entering the shared pool.' },
    indianAdaptation: 'Use a paper diagram, not a real bath. The transferable idea is that preparation belongs at the preparation station, not in a shared area. Local facility rules may differ.',
    stepByStep: ['On paper draw a faucet and a shared pool.', 'Write wash and rinse under the faucet; write soak under the pool.', 'Put a towel token outside the pool. Add a soap bubble to the elbow of a stick figure.', 'Say where the figure goes next and why. Check: it goes to the faucet to rinse.'],
    twoMinuteExercise: { title: 'The soap-on-elbow test', instruction: 'Without looking, draw the two stations and explain what to do if soap is still on your elbow.' },
    challenges: { daily: 'Recall the two zones in order without reopening the lesson.', weekly: 'Explain why a sentō does not have to be an onsen, then recall the towel rule.' },
    commonMistakes: ['Treating the soaking pool as a rinse station.', 'Assuming one venue’s rules apply everywhere.'],
    limitations: 'Follow on-site rules and staff guidance. The exercise does not require visiting a bath or using hot water.',
    reflectionQuestions: ['Why rinse before entering rather than in the pool?', 'What should you do with the towel as you enter?'],
    memoryTechnique: 'Wash and rinse at the tap. Soak in the pool.',
    recommendedResources: [{ type: 'Article', title: 'Japanese Bathing Culture Uncovered: A Guide to Sento', creator: 'GO TOKYO' }],
    citations: [{ title: 'Japanese Bathing Culture Uncovered: A Guide to Sento', author: 'GO TOKYO', year: '2018', note: 'History, washing before entering and keeping towels out of the water.', url: 'https://www.gotokyo.org/en/story/guide/japanese-bathing-culture-uncovered-a-guide-to-sento/index.html' }, { title: 'Guide to Bathing in Japan', author: 'Japan National Tourism Organization', year: 'n.d.', note: 'Cross-checks the difference between sentō and onsen and explains shared bathing etiquette.', url: 'https://www.japan.travel/en/guide/bathing-manners-and-tips/' }],
    tamilAudio: { quickScript: [], deepScript: [] }
  },
  {
    id: 'shoji-light-without-clear-view', category: 'art', priority: 'Useful', durationMin: 7, jpName: 'Shōji', kanji: '障子', pronunciation: 'shoh-jee',
    title: { en: 'Shōji: Let light in without a clear view', ta: 'ஷோஜி: வெளிச்சம் வரும், காட்சி தெளிவாகத் தெரியாது', tanglish: 'Shōji: Velicham varum, aana view clear-aa theriyaadhu' },
    summary: { en: 'Compare a clear sheet, tracing paper and card to separate two decisions: how much light enters and how much detail stays visible.', ta: 'தெளிவான தகடு, டிரேசிங் பேப்பர், அட்டை மூன்றையும் ஒப்பிட்டு வெளிச்சத்தையும் காட்சித் தெளிவையும் தனித்தனியாகப் பாருங்க.', tanglish: 'Clear sheet, tracing paper, card moonaiyum compare panni light-um detail-um thani thaniyaa paarunga.' },
    englishExplanation: 'A traditional paper shōji has a wooden lattice covered with translucent paper. Translucent means it lets some light through, but spreads that light so fine details beyond the screen are harder to see. Imagine holding a printed letter a handspan behind the screen: clear plastic may let you read it, tracing paper may still glow but blur the letter, and opaque card may block the light through its middle. This separates two choices: keep some daylight, and decide how much of the view you want to retain.',
    tamilExplanation: 'பாரம்பரிய ஷோஜி என்பது மரச் சட்டத்தில் ஒளி ஊடுருவும் காகிதம் பொருத்திய திரை. காகிதம் சில ஒளிக்கதிர்களை உள்ளே விடும்; ஆனால் அந்த ஒளி சிதறுவதால் பின்னால் உள்ள நுணுக்கமான விவரங்கள் தெளிவாகத் தெரியாது. ஒரு எழுத்தைத் திரைக்குப் பின்னால் ஒரு சாண் தூரத்தில் வைத்துப் பாருங்க. தெளிவான பிளாஸ்டிக் வழியாக எழுத்தைப் படிக்கலாம். டிரேசிங் பேப்பரில் வெளிச்சம் தெரிந்தாலும் எழுத்து மங்கலாம். தடித்த அட்டையின் நடுவில் ஒளி வராது.',
    tanglishExplanation: 'Traditional Shōji-na wood grid mela translucent paper potta Japanese screen. Andha paper light-aa ulla vida mudiyum, aana light-ai scatter pannuradhaal pinnaadi irukkura fine detail blur aagum. Oru letter-ai screen-kku pinnaadi oru saan distance-la vechu paarunga. Clear plastic-la letter theriyum. Tracing paper glow aagalam, aana letter blur aagalam. Thick card center vazhiya light pogadhu.',
    historicalBackground: 'The Metropolitan Museum of Art describes latticed paper shōji in its exhibition on Kyoto. Japan Tourism Agency describes sliding paper screens bringing in light at Jishō-ji’s Tōgudō. These document particular architectural uses, not a claim about every present-day Japanese home.',
    whyItExists: 'A screen can let a room receive daylight while reducing the detail visible across the boundary.',
    realLifePractice: 'When choosing a removable desk divider, decide separately whether you need daylight, privacy, or both, then test a sample in both lighting directions.',
    scienceAndPsychology: 'A translucent sheet scatters transmitted light, which can blur spatial detail. The same screen can reveal a silhouette when the object is near or strongly backlit. This is an observation exercise, not a privacy certification.',
    mythVsReality: { myth: 'If light passes through, the view must be sharp.', reality: 'Light transmission and view clarity differ. A sheet can glow while fine detail is blurred.' },
    practicalBenefits: ['Explain the difference between clear, translucent and opaque.', 'Choose a screen based on both light and visibility.'],
    realLifeStory: 'Fictional scene: Meena wants daylight at her study table without a clear view of the clutter behind it. In a desk model, tracing paper still glows but the large letter behind it is harder to read. Late that evening she reverses the lighting and notices a shape she could not see before.',
    diagramType: 'triad', diagramData: { title: 'Three materials, two things to observe', nodes: ['Clear: light and detail', 'Translucent: light, less detail', 'Opaque: blocks light through the middle'], caption: 'Test whether a surface lights up and whether the distant letter stays readable.' },
    indianAdaptation: 'Use tracing or butter paper, a clear file sleeve and scrap carton; these are test materials, not authentic shōji. Work on a table in daylight without modifying windows or placing paper on lamps.',
    stepByStep: ['Stand a card with a large printed letter in indirect daylight. Keep your viewing position fixed.', 'Hold the clear sleeve, tracing paper and carton, one at a time, a handspan in front of the letter. Keep the distance and lighting unchanged.', 'For each material, note whether the letter is readable and light reaches the middle of the material.', 'Repeat using only tracing paper with the letter closer. Observe whether the letter or its outline becomes easier to see.'],
    twoMinuteExercise: { title: 'Light or detail?', instruction: 'Before testing, predict which sheets let some light through and which preserve the most detail. Compare your prediction with what you can see.' },
    challenges: { daily: 'Explain why a glowing screen does not have to show a clear view.', weekly: 'Repeat by reversing which side of the screen is brighter. Note any visible silhouettes.' },
    commonMistakes: ['Treating translucence as guaranteed privacy.', 'Changing both the distance and the lighting before comparing.'],
    limitations: 'The result depends on material thickness, distance and lighting. The model is not a recommendation to use paper near lamps, heat or building fixtures.',
    reflectionQuestions: ['How can a screen glow while a letter behind it looks blurred?', 'Why might you test a divider at night as well as during the day?'],
    memoryTechnique: 'Light through is not the same as a view through.',
    recommendedResources: [{ type: 'Article', title: 'Kyoto: Capital of Artistic Imagination exhibition guide', creator: 'The Metropolitan Museum of Art' }],
    citations: [{ title: 'Kyoto: Capital of Artistic Imagination exhibition guide', author: 'The Metropolitan Museum of Art', year: '2019', note: 'Describes latticed wood and translucent paper filtering light.', url: 'https://www.metmuseum.org/exhibitions/listings/2019/kyoto-capital-artistic-imagination/exhibition-guide' }, { title: 'Tōgudō', author: 'Japan Tourism Agency', year: 'n.d.', note: 'Documents sliding paper screens used to let light into a specific room in Kyoto.', url: 'https://www.mlit.go.jp/tagengo-db/en/R1-00459.html' }, { title: 'Museum Architecture', author: 'The National Museum of Modern Art, Kyoto', year: 'n.d.', note: 'Provides a contemporary museum comparison; its translucent glass is not traditional shōji paper.', url: 'https://www.momak.go.jp/English/about/architecture.html' }],
    tamilAudio: { quickScript: [], deepScript: [] }
  },
  {
    id: 'omiyage-choose-for-the-recipient', category: 'social', priority: 'Useful', durationMin: 7, jpName: 'Omiyage', kanji: 'お土産', pronunciation: 'o-mi-ya-ge',
    title: { en: 'Omiyage: Bring back something easy to share', ta: 'ஒமியாகே: பயணத்திலிருந்து பகிர வசதியான பரிசு', tanglish: 'Omiyage: Trip-la irundhu easy-aa share panra gift' },
    summary: { en: 'Plan a small travel gift around the people receiving it, not around the largest box.', ta: 'பெரிய பெட்டியைத் தேடாமல், யாருடன் பகிரப் போறீங்கன்னு பார்த்து ஒரு சின்னப் பரிசைத் தேர்வு செய்யுங்க.', tanglish: 'Periya box paarthu vaangaama, yaarukku share panrom-nu yosichu oru chinna trip gift choose pannunga.' },
    englishExplanation: 'Omiyage can mean a souvenir. One social use is bringing something back for other people after travelling. A Fukushima Prefecture guide for incoming workers describes regional foods in individually wrapped portions as a common choice. Compare a six-piece box and an eight-piece box for seven people: the first does not leave one for each person, even if the box looks nicer. If the group does not exchange gifts, you do not need to buy anything. The useful question is not how impressive the box looks, but whether the gesture fits the people and setting.',
    tamilExplanation: 'ஒமியாகே என்றால் பயண நினைவுப் பொருள். பயணத்திலிருந்து திரும்பும்போது மற்றவர்களுக்காகக் கொண்டுவரும் சிறிய பரிசையும் அப்படிச் சொல்லலாம். ஃபுகுஷிமா மாகாண வழிகாட்டியில், சென்ற ஊரின் உணவுப் பொருளைத் தனித்தனியாகப் பொட்டலமிட்டுப் பகிர்வது ஒரு பொதுவான உதாரணம். ஏழு பேருக்கு ஆறு பொட்டலம் இருந்தால் ஒருவருக்குக் கிடைக்காது. பரிசு பகிரும் வழக்கம் அந்தக் குழுவில் இல்லையென்றால் எதுவும் வாங்க வேண்டியதில்லை.',
    tanglishExplanation: 'Omiyage-na souvenir-nu artham. Trip mudinju mathavangalukkaaga kondu vara chinna gift-um omiyage. Fukushima guide-la local food-ai individual packets-la share panradhu common example. Ezhu perukku aaru packet box-na orutharukku kidaikkaadhu. Andha group-la gifts share panra vazhakkam illainaa vaanganum-nu avasiyam illa.',
    historicalBackground: 'This lesson focuses on a documented contemporary use, not an origin story. Fukushima’s guide gives a workplace example, while the Japan Foundation’s language material also includes presenting a souvenir in a social setting.',
    whyItExists: 'A modest gift can acknowledge people while sharing a small, concrete connection to a place you visited.',
    realLifePractice: 'If a group already welcomes travel gifts, check who is included and whether a non-food option would be easier.',
    scienceAndPsychology: 'This is recipient-focused planning, not a finding about how gifts affect happiness. Sufficient portions and clear information make a gift easier to accept or decline.',
    mythVsReality: { myth: 'Every Japanese team expects expensive gifts after every trip.', reality: 'A regional snack is one documented choice; check the group norm and any gifting rules first.' },
    practicalBenefits: ['Choose a gesture that fits the people and context.', 'Spot a serving-count mismatch before buying anything.'],
    realLifeStory: 'Fictional scene: Arun sees a bright souvenir box with six pieces for a group of seven. He stops to count. The group already swaps postcards from trips, so he brings one postcard to pin in their shared space instead of buying another box.',
    diagramType: 'stages', diagramData: { title: 'Choose from the recipient outward', nodes: ['Check group norm', 'Count recipients if sharing portions', 'Choose or skip', 'Offer without pressure'], caption: 'A suitable gift can be small, non-food, or unnecessary.' },
    indianAdaptation: 'For a Tamil Nadu trip, use a postcard from the town as the exercise. At work or school, follow local gifting rules. For real food gifts, leave ingredient information available rather than guessing what is suitable.',
    stepByStep: ['Write a fictional scenario with seven coworkers and a team rule that allows optional gifts.', 'Compare a six-piece box, an eight-piece box and a local postcard for a communal noticeboard.', 'Explain which options include everyone and which require checking food or team preferences.', 'Change the scenario to a no-gift team. Revise the plan to a no-purchase gesture or no gift.'],
    twoMinuteExercise: { title: 'Count before you choose', instruction: 'Choose between six portions, eight portions, or one communal postcard for seven fictional recipients. Explain one reason to skip the purchase.' },
    challenges: { daily: 'Recall the two clues: group norm and recipient fit.', weekly: 'Write a one-line travel note for a group that does not exchange gifts.' },
    commonMistakes: ['Buying based on box size without checking portions.', 'Treating a documented example as a rule that applies to every person or workplace.'],
    limitations: 'This lesson does not provide food allergy or cross-border import guidance. You do not need to buy food to complete the exercise.',
    reflectionQuestions: ['Why might a postcard be more suitable than a six-piece box?', 'What changes if the group does not exchange gifts?'],
    memoryTechnique: 'People first, place second, price last.',
    recommendedResources: [{ type: 'Article', title: 'Fukushima New JET Guide: The Gift of Omiyage', creator: 'Fukushima Prefecture' }],
    citations: [{ title: 'Fukushima New JET Guide: The Gift of Omiyage', author: 'Fukushima Prefecture', year: 'n.d.', note: 'Describes individually wrapped regional foods as a typical shared example; its context is incoming JET participants.', url: 'https://wwwcms.pref.fukushima.jp/uploaded/attachment/470391.pdf#page=11' }, { title: 'Irodori Elementary 1, Lesson 17', author: 'The Japan Foundation', year: 'n.d.', note: 'Shows the term and a social souvenir-giving context, including non-food examples.', url: 'https://www.irodori.jpf.go.jp/assets/data/elementary01/pdf/Y_L17.pdf#page=5' }],
    tamilAudio: { quickScript: [], deepScript: [] }
  },
  {
    id: 'yosegaki-many-voices-one-card', category: 'social', priority: 'Useful', durationMin: 7, jpName: 'Yosegaki', kanji: '寄せ書き', pronunciation: 'yo-se-ga-ki',
    title: { en: 'Yosegaki: Many voices on one card', ta: 'யொசெகாகி: ஒரே அட்டையில் பலரின் வாழ்த்துகள்', tanglish: 'Yosegaki: Oru card-la pala peroda vaazhthukkal' },
    summary: { en: 'Leave room for different memories and make a group card readable at a glance.', ta: 'ஒவ்வொருவரின் நினைவுக்கும் இடம் கொடுத்து, குழு அட்டையைச் சுலபமாகப் படிக்கும்படி வடிவமைங்க.', tanglish: 'Ovvorutharoda nyabagathukkum idam kuduthu, group card-a easy-aa padikka mudiyura maari pannunga.' },
    englishExplanation: 'A yosegaki gathers messages from different people on one object, often a card. The Japan Foundation describes examples for farewells and weddings. Imagine six classmates signing for a friend: if the first person fills the page, five voices get squeezed into the corner. Dividing the writing area into six zones first gives every contributor space. Keep each note in the writer’s own words and use one specific memory instead of making everyone copy the same greeting.',
    tamilExplanation: 'யொசெகாகி என்பது பலர் தங்கள் செய்திகளை ஒரே அட்டையில் சேர்த்து எழுதுவது. ஜப்பான் ஃபவுண்டேஷன் பிரியாவிடை, திருமணம் போன்ற நிகழ்ச்சிகளை உதாரணமாகக் குறிப்பிடுகிறது. ஆறு நண்பர்கள் எழுத வேண்டிய அட்டையை முதல் நபரே நிரப்பினால் மற்றவர்களுக்கு ஓரத்தில் கொஞ்சம் இடம்தான் மிஞ்சும். முதலில் ஆறு பகுதிகள் ஒதுக்குங்க. ஒவ்வொருவரும் ஒரே வாழ்த்தை நகலெடுக்காமல், தங்களுக்கு நினைவில் இருக்கும் ஒரு நிகழ்வைத் தங்கள் சொற்களில் எழுதட்டும்.',
    tanglishExplanation: 'Yosegaki-na pala peroda message-ai ore card-la serkkuradhu. Japan Foundation farewell, wedding-la indha maari cards use panradha example-aa kaattudhu. Aaru per ezhutha pora card-ai first person full-aa fill pannittaa mathavangalukku corner mattum dhaan kidaikkum. First aaru slots podunga. Ovvorutharum same greeting copy pannaama, avangalukku nyabagam irukkura oru moment-ai own words-la ezhuthalaam.',
    historicalBackground: 'The Japan Foundation’s Irodori course describes group messages on paper or a card and identifies shikishi as a decorative board used for some examples. A University of Tokyo feature shows a real card with messages from a student’s classmates. These sources demonstrate use cases, not a universal rule or a verified origin.',
    whyItExists: 'One object lets a recipient keep individual voices together, including a message from a contributor who cannot attend.',
    realLifePractice: 'Invite optional contributions, agree who can see the card, and offer an easy way to submit without attending the event.',
    scienceAndPsychology: 'This exercise compares layout and legibility, not emotional effects. When several messages compete for space, visible slots and margins make it easier to track which note belongs to whom.',
    mythVsReality: { myth: 'A real yosegaki needs a fancy board and a message from everyone.', reality: 'The sources include paper or card. Contributions should be voluntary; the exercise works on a plain sheet.' },
    practicalBenefits: ['Fit six individual notes on one readable page.', 'Turn a generic greeting into a short, specific memory.'],
    realLifeStory: 'Fictional scene: For Priya’s last class, Kavya sketches six spaces around a blank centre. One note says, “You returned my lab notebook before the exam.” Another thanks Priya for explaining a tricky diagram. The two notes stay different and neither crowds out the next writer.',
    diagramType: 'stages', diagramData: { title: 'Make space before collecting words', nodes: ['Choose the recipient', 'Mark optional message slots', 'Keep the writers’ words', 'Check spacing and names'], caption: 'Plan a small space for each voice, then check the reading order.' },
    indianAdaptation: 'Use the blank side of an A4 sheet for a class farewell. Writers can choose Tamil, English or both. Keep private notes or signatures off social media unless the contributors consent.',
    stepByStep: ['Draw a heading and six boxes on scrap paper, leaving a margin around each box.', 'Pretend that each box belongs to a different fictional classmate. In two boxes write one real-sounding action and a thank-you.', 'Compare those notes with a copied “All the best.” Decide which details tell the recipient what was remembered.', 'Leave one slot empty intentionally and verify the card still looks readable. An optional contribution should not block delivery.'],
    twoMinuteExercise: { title: 'One memory, two lines', instruction: 'Write a two-line note for an imaginary classmate who taught you something. Keep the particular act; remove words that do not change the meaning.' },
    challenges: { daily: 'Redraw the six-slot layout without viewing the diagram.', weekly: 'Test a two-column layout for eight notes and check whether someone can find a named note without searching the whole page.' },
    commonMistakes: ['Giving the first contributor most of the space.', 'Rewriting everyone’s notes into the same voice.', 'Posting a photo of a private group card without permission.'],
    limitations: 'The layout and consent steps are practical adaptations, not claims about a historical Japanese format. The practice does not require asking or contacting anyone.',
    reflectionQuestions: ['What specific detail makes a note sound like its writer?', 'What would you change if only three people choose to contribute?'],
    memoryTechnique: 'One card, many voices, room for each.',
    recommendedResources: [{ type: 'Article', title: 'Irodori Elementary 1, Lesson 18: Yosegaki', creator: 'The Japan Foundation' }],
    citations: [{ title: 'Irodori Elementary 1, Lesson 18', author: 'The Japan Foundation', year: 'n.d.', note: 'Describes group message collections, occasions and the shikishi board.', url: 'https://www.irodori.jpf.go.jp/assets/data/elementary01/pdf/Y_L18.pdf#page=26' }, { title: 'Learning about Myself while Learning about East Asian History', author: 'The University of Tokyo', year: 'n.d.', note: 'Documents a student’s actual card with handwritten messages from classmates.', url: 'https://www.u-tokyo.ac.jp/en/whyutokyo/people006.html' }],
    tamilAudio: { quickScript: [], deepScript: [] }
  },
  {
    id: 'soroban-read-one-rod', category: 'learning', priority: 'Useful', durationMin: 7, jpName: 'Soroban', kanji: 'そろばん', pronunciation: 'so-ro-ban',
    title: { en: 'Soroban: Read one rod', ta: 'சொரொபான்: ஒரு கம்பியிலுள்ள எண்ணைப் படிப்போம்', tanglish: 'Soroban: Oru rod-la enna digit-nu padippom' },
    summary: { en: 'Read a digit from the beads moved toward the horizontal bar, without counting the beads left at rest.', ta: 'குறுக்குக் கோட்டை நோக்கி நகர்த்திய மணிகளை மட்டும் பார்த்து இலக்கத்தைக் கண்டுபிடிங்க.', tanglish: 'Crossbar pakkam move panna beads mattum paathu digit-ai kandupidinga.' },
    englishExplanation: 'On one rod of a modern Japanese soroban, the upper bead is worth five and each of the four lower beads is worth one. Only beads moved toward the horizontal bar count. If the upper bead is down and two lower beads are up, the rod shows 5 + 2 = 7. If you move the upper bead away while keeping the two lower beads in place, the same rod shows 2. The value changed because a five stopped counting, not because the total number of beads changed.',
    tamilExplanation: 'நவீன ஜப்பானிய சொரொபானின் ஒரு கம்பியில் மேலே ஒரு மணி, கீழே நான்கு மணிகள் இருக்கும். மேல் மணியின் மதிப்பு ஐந்து; கீழே உள்ள ஒவ்வொரு மணிக்கும் மதிப்பு ஒன்று. நடுவிலுள்ள குறுக்குக் கம்பியை நோக்கி நகர்த்திய மணிகளை மட்டும் கணக்கில் எடுங்க. மேல் மணியையும் இரண்டு கீழ் மணிகளையும் நடுவை நோக்கி நகர்த்தினால் 5 + 2 = 7. மேல் மணியை மட்டும் நடுவிலிருந்து விலக்கினால் மதிப்பு 2 ஆகும்.',
    tanglishExplanation: 'Modern Japanese soroban-la oru rod-ku mela oru bead; keezha naalu beads. Mela irukkura bead value five. Keezha oru bead value one. Naduvula irukkura crossbar pakkam move panna beads mattum count. Upper bead-ai keezha, rendu lower beads-ai mela move panninaa 5 + 2 = 7. Upper bead-ai mattum crossbar-lendhu thalli vechaa 2.',
    historicalBackground: 'The League of Japan Abacus Associations describes the modern one-upper/four-lower layout and its development from earlier designs. Science Museum Group documents a 2001 example built for decimal calculation. Some historical examples have a different bead arrangement and should not be used to infer the modern layout.',
    whyItExists: 'One five-bead plus four one-beads lets one rod distinguish all ten digits, from zero through nine.',
    realLifePractice: 'Use a labelled paper rod to explain one digit clearly, rather than trying to copy advanced finger techniques.',
    scienceAndPsychology: 'The rod shows a representation of a digit. It does not demonstrate any claim about general memory, IQ or calculation speed.',
    mythVsReality: { myth: 'One upper bead and two lower beads means three.', reality: 'It means seven if all three are moved toward the bar: the upper bead contributes five.' },
    practicalBenefits: ['Separate bead count from bead value.', 'Read 0–9 on one modern soroban rod.'],
    realLifeStory: 'Fictional scene: Kavi sees three active beads and says three. She checks the upper bead’s label, says five plus two, then slides that upper bead away to confirm the new value is two.',
    diagramType: 'stages', diagramData: { title: 'Read the rod', nodes: ['Find the bar', 'Upper toward bar? Add 5', 'Count active lower beads', 'Add the two values'], caption: 'An inactive bead contributes nothing, even though you can still see it.' },
    indianAdaptation: 'Use paper discs or pencil circles on one vertical line. Write 5 above and 1 beside the four lower tokens. No purchase or special arithmetic skill is needed.',
    stepByStep: ['Draw one vertical rod and a horizontal bar. Make one paper token above the bar and four below.', 'Start with all tokens far from the bar and name the digit: zero.', 'Move the upper token down toward the bar and three lower tokens up toward it. Say 5 + 3 = 8.', 'Move only the upper token back. Read the new digit: three. Predict what happens if you then move one more lower token toward the bar.'],
    twoMinuteExercise: { title: 'Change one bead', instruction: 'Show six using one upper and one lower active bead. Move only the lower active bead away, then read the result: five.' },
    challenges: { daily: 'Draw one rod for 4, 5 and 9 without checking the example.', weekly: 'Ask yourself to spot the false example: six shown with six lower beads. Explain why that cannot appear on this rod.' },
    commonMistakes: ['Counting every visible bead rather than the active ones.', 'Treating the upper bead as one.', 'Using the older five-lower-bead layout without noting the difference.'],
    limitations: 'This is one-digit reading, not arithmetic across rods or a lesson in formal finger technique. In the paper model, grouped lower tokens move up as a cluster as needed.',
    reflectionQuestions: ['Why does moving only the upper bead away change seven to two?', 'How are zero and five different if none of the lower beads are active?'],
    memoryTechnique: 'Toward the bar counts. Top is five; bottom is ones.',
    recommendedResources: [{ type: 'Article', title: 'History of the Soroban', creator: 'League of Japan Abacus Associations' }],
    citations: [{ title: 'History of the Soroban', author: 'League of Japan Abacus Associations', year: 'n.d.', note: 'Documents the five-unit and one-unit counters and modern versus earlier layouts.', url: 'https://www.shuzan.jp/english/history/' }, { title: 'Soroban Japanese abacus, 2001', author: 'Science Museum Group', year: 'n.d.', note: 'Physical example with one bead worth five and four worth one on a rod.', url: 'https://collection.sciencemuseumgroup.org.uk/objects/co8001107' }, { title: 'Abacus Glossary: A. Basic Terms Regarding the Abacus', author: 'Japan Soroban Museum', year: 'n.d.', note: 'Defines the one-bead, five-bead and beam terminology.', url: 'https://soroban-museum.note.jp/n/nea7be2c9e44d?hl=en' }],
    tamilAudio: { quickScript: [], deepScript: [] }
  },
  {
    "id": "eki-stamp-place-clues",
    "category": "art",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Eki no sutampu",
    "kanji": "駅のスタンプ",
    "pronunciation": "e-ki no su-tam-pu",
    "title": {
      "en": "Japanese station stamps: Read a place through one image",
      "ta": "ஜப்பானிய ரயில் நிலைய முத்திரை: ஓர் ஓவியம் சொல்லும் இடம்",
      "tanglish": "Japanese station stamp: Oru picture-la ooroda clue"
    },
    "summary": {
      "en": "Read a station stamp as a designed clue to a place, then sketch one from an observation of your own.",
      "ta": "நிலைய முத்திரையில் ஓர் இடத்துக்கான குறிப்பைக் கண்டுபிடித்து, நீங்களே கவனித்த ஒன்றை வைத்து ஒரு முத்திரையை வரையுங்கள்.",
      "tanglish": "Station stamp-la ooroda clue-a kandupidichu, neenga notice panna oru detail-la unga stamp-a sketch pannunga."
    },
    "englishExplanation": "In one 2020 JR East redesign, each stamp combined a character from the station name with a symbol drawn from local history or features. The letter is a name clue; the symbol is a place clue. Neither tells you whether a stamp is available today. Try a fictional stamp: it says RIVER ROAD in small letters and shows three arches. You can read the name and count the arches. To say those arches belong to the old river bridge, you need another source, such as a named photo or an official station description.",
    "tamilExplanation": "2020-ல் JR East புதுப்பித்த முத்திரைகளில், நிலையப் பெயரிலிருந்து ஓர் எழுத்தையும் உள்ளூர் வரலாறு அல்லது தனிச்சிறப்பைக் குறிக்கும் ஒரு சின்னத்தையும் இணைத்தார்கள். எழுத்து பெயருக்கான குறிப்பு; சின்னம் இடத்துக்கான குறிப்பு. இன்று முத்திரை கிடைக்குமா என்பதை இரண்டுமே சொல்லாது. ஒரு கற்பனை முத்திரையில் RIVER ROAD என்று சிறிய எழுத்துகளும் மூன்று வளைவுகளும் உள்ளன. பெயரைப் படிக்கலாம்; வளைவுகளை எண்ணலாம். ஆனால் அவை பழைய ஆற்றுப் பாலத்தைக் குறிக்கின்றன என்று சொல்ல, பெயருடன் கூடிய படம் அல்லது நிலையத்தின் அதிகாரப்பூர்வ விளக்கம் போன்ற இன்னொரு ஆதாரம் வேண்டும்.",
    "tanglishExplanation": "2020 JR East redesign-la station name-la irundhu oru character-um, local history illa feature-a kaattura oru symbol-um serthaanga. Character name clue; symbol place clue. Innaikku stamp kidaikkuma-nu rendume solladhu. Oru fictional stamp-la RIVER ROAD-nu chinna letters-um moonu arch-um irukku. Name-a padikkalaam, arch-a ennalaam. Aana adhu pazhaya river bridge dhaan-nu solla, name potta photo illa official station description maadhiri vera evidence venum.",
    "historicalBackground": "JR East's 2020 Tokyo-area renewal announcement documents local motifs and names stations included in that renewal. JNTO separately describes a commemorative stamp offered aboard a Kyushu sightseeing train.",
    "whyItExists": "A portable memento connects part of a journey to a visual detail. Different operators and locations may have different arrangements.",
    "realLifePractice": "Keep a small reminder of a place by pairing one observed feature with the date and place name.",
    "scienceAndPsychology": "Practice separating direct observation from interpretation. This activity does not measure recall or establish that collecting stamps improves memory.",
    "mythVsReality": {
      "myth": "A station-stamp picture proves it depicts a particular landmark, and every station has a stamp.",
      "reality": "A picture can suggest a link. Verify the landmark independently and check availability for the specific station."
    },
    "practicalBenefits": [
      "Tell a visible detail apart from a guess.",
      "Create one legible travel memento without special materials."
    ],
    "realLifeStory": "Fictional scene: Nila sketches a bridge with three arches. Her friend guesses a famous landmark. Nila writes ‘unconfirmed’ next to the guess and keeps the visible arches in the sketch.",
    "diagramType": "stages",
    "diagramData": {
      "title": "From visual clue to paper stamp",
      "nodes": [
        "Observe a detail",
        "Name what you see",
        "Check what it represents",
        "Sketch one clear shape"
      ],
      "caption": "Leave a guess marked as a guess if you cannot verify it."
    },
    "indianAdaptation": "Draw something seen near a bus stop or railway station you know. Use an old notebook; no travel or official stamp is needed.",
    "stepByStep": [
      "Draw a small square and label it with a place you know.",
      "Write one observation and one possible interpretation separately.",
      "Check a sign or official description before identifying a landmark. If none is available, mark the identification uncertain.",
      "Draw just one recognizable silhouette. Shrink it to thumbnail size: can someone name what shape they see?"
    ],
    "twoMinuteExercise": {
      "title": "Three clues, three claims",
      "instruction": "Fictional stamp: RIVER ROAD; three arches. An old announcement lists the station. Sort these claims: (1) the print says River Road, (2) the arches depict the old river bridge, (3) the stamp is available today. Answer: (1) read directly; (2) verify the motif separately; (3) check current operator information. Then test your own sketch on someone who hasn’t seen the place."
    },
    "challenges": {
      "daily": "Record one detail at a familiar place without filling in facts you did not check.",
      "weekly": "Show two stamp sketches to a friend. Ask which is clearer at thumbnail size and revise the less legible one."
    },
    "commonMistakes": [
      "Adding so many details that the image becomes hard to read.",
      "Presenting a landmark guess as fact.",
      "Assuming availability or access from an older event notice."
    ],
    "limitations": "This is a paper design exercise, not a current station directory or a guide to collecting railway stamps. Check official instructions when visiting.",
    "reflectionQuestions": [
      "What can you actually see in your sketch?",
      "What would you need to verify before naming a specific landmark?"
    ],
    "memoryTechnique": "See it. Check it. Sketch it.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Station stamp renewal announcement",
        "creator": "JR East"
      }
    ],
    "citations": [
      {
        "title": "Station stamp renewal announcement",
        "author": "JR East",
        "year": "2020",
        "note": "Describes local motifs and the Tokyo-area renewal.",
        "url": "https://www.jreast.co.jp/press/2020/tokyo/20200616_to03.pdf"
      },
      {
        "title": "Discover the Sights and Tastes of Kyushu Through Unforgettable Rail Journeys",
        "author": "Japan National Tourism Organization",
        "year": "2021",
        "note": "Documents a specific sightseeing train's commemorative stamp as a travel memento.",
        "url": "https://www.japan.travel/en/japan-magazine/2101_discover-the-sights-and-tastes-of-kyushu-through-unforgettable-rail-journeys/"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "hazard-map-plan-versus-now",
    "category": "skills",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Hazādo mappu",
    "kanji": "ハザードマップ",
    "pronunciation": "ha-zaa-do map-pu",
    "title": {
      "en": "Japanese hazard maps: A planning map is not a live warning",
      "ta": "ஜப்பானின் அபாய வரைபடம்: திட்டமிடும் வரைபடம் நேரடி எச்சரிக்கை அல்ல",
      "tanglish": "Japan hazard map: Plan panna map vera, live warning vera"
    },
    "summary": {
      "en": "Tell a mapped flood scenario from current warnings and practise with a fictional neighborhood.",
      "ta": "வெள்ளம் ஏற்படக்கூடிய பகுதியைக் காட்டும் வரைபடத்தையும் தற்போதைய எச்சரிக்கையையும் வேறுபடுத்திப் பாருங்கள்.",
      "tanglish": "Flood scenario map-um innaikku warning-um epdi vera nu oru fictional area-la practice pannunga."
    },
    "englishExplanation": "Use two labels before reading any shading: what hazard is shown, and whether the map is a planning scenario or a current estimate. Japan’s Hazard Map Portal provides planning layers. JMA’s Kikikuru shows current rain-related risk separately for inundation, river flooding and landslides. In the fictional library case, a river-flood scenario and a current landslide-risk screenshot answer different questions. Read the hazard name and legend, then check the time and coverage of the current view. Neither map proves that water is inside the library. In a real event, consult current official local warnings and instructions.",
    "tamilExplanation": "வண்ணத்தைப் புரிந்துகொள்ளும் முன் இரண்டு விஷயங்களைப் பாருங்கள்: எந்த அபாயத்தைக் காட்டுகிறது? இது திட்டமிடும் வரைபடமா, தற்போதைய அபாய மதிப்பீடா? ஜப்பானின் அபாய வரைபடத் தளம் திட்டமிட உதவுகிறது. ஜப்பான் வானிலை அமைப்பின் கிகிகுரு, மழைநீர் தேங்குதல், ஆற்று வெள்ளம், நிலச்சரிவு ஆகியவற்றின் தற்போதைய அபாயத்தைத் தனித்தனியாகக் காட்டுகிறது. கற்பனை நூலக உதாரணத்தில் ஆற்று வெள்ளத் திட்ட வரைபடமும் நிலச்சரிவு அபாயப் படமும் வெவ்வேறு கேள்விகளுக்குப் பதில் தருகின்றன. அபாயத்தின் பெயர், வண்ண விளக்கம், படத்தின் நேரம், அது காட்டும் பகுதி ஆகியவற்றைப் பாருங்கள். நூலகத்துக்குள் தண்ணீர் இருப்பதை இவை நிரூபிக்காது. உண்மையான அவசரத்தில் உள்ளூர் அதிகாரிகளின் தற்போதைய எச்சரிக்கைகளையும் வழிமுறைகளையும் பின்பற்றுங்கள்.",
    "tanglishExplanation": "Colour paakkuradhukku munnaadi rendu label check pannunga: endha hazard, idhu planning scenario-va illa current risk estimate-aa? Japan Hazard Map Portal planning-ku. JMA Kikikuru-la rainwater pooling, river flood, landslide risks thanithaniya kaattuvaanga. Fictional library example-la river-flood planning map-um landslide-risk screenshot-um ore kelvikku answer illa. Hazard name, legend, time, coverage check pannunga. Indha rendu map-um library ulla thanni irukku-nu prove pannaadhu. Real emergency-na current official local warning-um instructions-um follow pannunga.",
    "historicalBackground": "Japan’s national portal provides two complementary routes: overlay selected hazard data and find published municipal hazard maps. This lesson uses present-day agency documentation, not a claim about the origin of local practices.",
    "whyItExists": "Maps help people prepare before an event by identifying which hazard a place is exposed to under the conditions described in the legend.",
    "realLifePractice": "During calm weather, look up the legend with a family member and note where to check official live information later.",
    "scienceAndPsychology": "Read a map's conditions and the time of a live message as separate bits of evidence. This exercise tests interpretation, not resilience or real emergency outcomes.",
    "mythVsReality": {
      "myth": "A colored flood zone means flooding is happening there now; a blank area guarantees safety.",
      "reality": "A planning map represents its selected scenario and coverage. Check the legend, and consult current official instructions during actual events."
    },
    "practicalBenefits": [
      "Explain what a flood layer can and cannot show.",
      "Keep planning information distinct from time-sensitive notices."
    ],
    "realLifeStory": "Fictional scene: Kavi reads a rain message and opens a planning map. His sister points out the flood shading was printed months ago. They label the two items ‘scenario’ and ‘current notice’; they do not use either as proof of a particular street’s current condition.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Planning evidence versus current information",
      "nodes": [
        "Select a hazard",
        "Read the legend",
        "Label the scenario",
        "Check current official instructions when needed"
      ],
      "caption": "One pin and one color do not settle what is happening right now."
    },
    "indianAdaptation": "Use a fictional Tamil Nadu neighborhood or an official local planning map for a calm-day practice exercise. Save links to official local alerts separately; Japanese maps are not local guidance for India.",
    "stepByStep": [
      "Sketch a library and two nearby streets, labeling the whole sketch Fictional.",
      "Shade part of the sketch. Write a legend: ‘Flooding modeled for this scenario’.",
      "Write a second card with a fictional current rain notice; label its issue time.",
      "Tell a partner one fact from each card and one thing neither card confirms."
    ],
    "twoMinuteExercise": {
      "title": "Same pin, different question",
      "instruction": "Fictional cards: A shades the library on a river-flood planning map. B is a landslide-risk screenshot from 08:00; it is now 12:00. A friend says, ‘B has no shading at the library, so there is no flood risk now.’ Name two errors. Answer: B is about landslides, not river flooding; B is a four-hour-old screenshot, not current information. A supports a planning claim under its scenario, not an observation of water inside the library."
    },
    "challenges": {
      "daily": "When reading any risk graphic, find its date and legend before summarizing it.",
      "weekly": "Teach someone the difference between a static planning map and a live official alert; ask for a fresh example."
    },
    "commonMistakes": [
      "Assuming the same colors mean the same thing across different layers.",
      "Confusing absence of shading with a safety guarantee.",
      "Treating an old screenshot as instructions for an active incident."
    ],
    "limitations": "This is a reading exercise, not evacuation, routing, or emergency advice. Check official local instructions for a real event; never use the fictional map to make a real decision.",
    "reflectionQuestions": [
      "What assumption does the legend attach to the shaded area?",
      "What fact would you still need before telling someone a named street is flooded?"
    ],
    "memoryTechnique": "Legend for the scenario. Time for the notice.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Japan Hazard Map Portal",
        "creator": "MLIT / Geospatial Information Authority of Japan"
      }
    ],
    "citations": [
      {
        "title": "Hazard Map Portal",
        "author": "MLIT / Geospatial Information Authority of Japan",
        "year": "n.d.",
        "note": "Shows the overlay layers and links to municipal maps.",
        "url": "https://disaportal.gsi.go.jp/index.html"
      },
      {
        "title": "MLIT Disaster Prevention Portal: Damage Status",
        "author": "Ministry of Land, Infrastructure, Transport and Tourism",
        "year": "n.d.",
        "note": "Describes separate Japan Meteorological Agency current hazard-level risk maps.",
        "url": "https://www.mlit.go.jp/river/bousai/bousai-portal/en/helpful01/index.html"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "tenugui-one-cloth-two-scenes",
    "category": "art",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Tenugui",
    "kanji": "手拭い",
    "pronunciation": "te-nu-gu-i",
    "title": {
      "en": "Tenugui: Make one cloth read as two objects",
      "ta": "தெனுகுய்: ஒரே துணியை இரண்டு பொருளாகக் காட்டுங்கள்",
      "tanglish": "Tenugui: Ore thuniya rendu porula kaattunga"
    },
    "summary": {
      "en": "See how a cloth works as a stage prop, then test which gesture makes a pretend object recognizable.",
      "ta": "ஒரு துணி மேடைப் பொருளாக எப்படிப் பயன்படுகிறது என்பதைப் பாருங்கள். எந்தச் செய்கை கற்பனைப் பொருளைப் புரிய வைக்கிறது என்று சோதியுங்கள்.",
      "tanglish": "Oru thuni stage prop-aa epdi use aagudhu-nu paarunga. Endha gesture paathaa pretend object puriyudhu-nu test pannunga."
    },
    "englishExplanation": "A tenugui is a flat-woven cotton cloth. In a Japanese government interview, rakugo performer Katsura Fukuryu describes using the cloth as a prop. Try a different question from ‘Can I show two objects?’: does one extra action help a viewer distinguish between two plausible guesses? Hold a folded cloth against your ear. It could suggest listening to a phone or checking an earache. Keep the fold and position the same, then silently mouth a short reply. The reply is the added cue. Ask your viewer what they saw before asking what object they inferred. This is a classroom test, not a traditional rakugo routine.",
    "tamilExplanation": "தெனுகுய் என்பது தட்டையாக நெய்த பருத்தித் துணி. ஜப்பான் அரசின் நேர்காணலில் ரகுகோ கலைஞர் கட்சுரா ஃபுகுர்யூ இதை மேடைப் பொருளாகப் பயன்படுத்துவதாகக் கூறுகிறார். ஒரு கூடுதல் செய்கை இரண்டு ஊகங்களைப் பிரிக்க உதவுகிறதா என்று பாருங்கள். மடித்த துணியைக் காதில் வையுங்கள். அது தொலைபேசியில் கேட்பது போலவும் காதுவலியைச் சோதிப்பது போலவும் தெரியலாம். மடிப்பும் இடமும் மாறாமல், ஒரு சிறிய பதிலை ஒலியின்றி வாயசைத்துக் காட்டுங்கள். அந்தப் பதில்தான் கூடுதல் துப்பு. என்ன செய்கையைப் பார்த்தார்கள் என்று முதலில் கேளுங்கள்; என்ன பொருளாக ஊகித்தார்கள் என்று பிறகு கேளுங்கள். இது பயிற்சி; பாரம்பரிய ரகுகோ காட்சி அல்ல.",
    "tanglishExplanation": "Tenugui-na flat-aa neinja cotton thuni. Japan government interview-la rakugo performer Katsura Fukuryu idha stage prop-aa use pannradha solraar. Oru extra action rendu guess-a pirikka help pannumaa nu paarunga. Madicha thuniya kaadhula vechaa phone-la kekkura maariyum kaadhu vali check panra maariyum theriyalaam. Fold-um position-um maathaama, satham illaama oru chinna reply solra maari vaaya asainga. Andha reply dhaan extra clue. Enna action paathaanga nu modhalla kelunga; enna object-nu guess pannaanga nu appuram kelunga. Idhu practice; traditional rakugo scene illa.",
    "historicalBackground": "Japan’s government feature documents contemporary rakugo performance using a tenugui. The Nikkei National Museum exhibition also shows the cloth as a designed object; these sources describe different uses of the same kind of cloth.",
    "whyItExists": "This exercise shows how a simple prop can suggest more than one object without changing costumes or equipment.",
    "realLifePractice": "Before explaining either scene, ask a partner to name the object and point to the clue they noticed.",
    "scienceAndPsychology": "This small observation checks whether a particular partner recognized your gesture. It does not establish a universal gesture or measure learning gains.",
    "mythVsReality": {
      "myth": "The prop must look exactly like the object for the audience to understand.",
      "reality": "A recognizable action can suggest an object, but a viewer can misread the gesture. Ask what clue they used."
    },
    "practicalBenefits": [
      "Distinguish a prop from the object it represents.",
      "Use audience feedback to clarify a silent demonstration."
    ],
    "realLifeStory": "Fictional scene: Mira holds a folded cloth still. Her friend sees only a cloth. Mira lifts it to her ear; her friend guesses phone and identifies the pose as the clue.",
    "diagramType": "stages",
    "diagramData": {
      "title": "One cloth, two interpretations",
      "nodes": [
        "Keep the cloth and fold the same",
        "Change the gesture",
        "Ask the viewer what they inferred"
      ],
      "caption": "The audience observes the cloth and movement; the pretend object is an inference."
    },
    "indianAdaptation": "Use a clean handkerchief or cotton towel you already own. Try the activity with Tamil or English explanations after the silent round.",
    "stepByStep": [
      "Fold a clean cloth into a narrow strip. Keep the fold the same throughout.",
      "Silently hold it beside your ear and wait for a guess.",
      "Without refolding, hold it below your eyes and move your gaze as if reading.",
      "Ask what each gesture suggested. If the viewer did not guess, change one cue and try again."
    ],
    "twoMinuteExercise": {
      "title": "Same pose, one extra clue",
      "instruction": "Use two willing viewers separately if possible. Show only the ear pose to A; show the same pose plus a silently mouthed reply to B. Ask each: ‘What action did you see?’ then ‘What object did it suggest?’ Example: A says ‘cloth at ear, maybe earache’; B says ‘cloth at ear and a reply, maybe phone.’ The reply may have helped, but two viewers can differ for other reasons. With one viewer, record the first guess before adding the cue; the first scene may influence the second. Don’t reveal either answer before both guesses are recorded."
    },
    "challenges": {
      "daily": "Show a familiar action silently using one harmless household object.",
      "weekly": "Try one scene with a new viewer and update the gesture rather than telling them the answer first."
    },
    "commonMistakes": [
      "Changing both cloth and gesture before comparing scenes.",
      "Counting a guess made after you told the answer.",
      "Presenting classroom examples as traditional rakugo routines."
    ],
    "limitations": "The activity is not a lesson in traditional rakugo repertoire. Gesture interpretation varies by viewer and context.",
    "reflectionQuestions": [
      "What did your partner actually see, and what did they infer?",
      "What single cue would you change if the note was mistaken for a mirror?"
    ],
    "memoryTechnique": "Same prop. Add one cue. Separate what they saw from what they guessed.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Tenugui in rakugo",
        "creator": "Highlighting Japan, Government of Japan"
      }
    ],
    "citations": [
      {
        "title": "What the Kimono and Japanese Accessories Mean to Me",
        "author": "Government of Japan",
        "year": "2024",
        "note": "First-person account by Katsura Fukuryu of the cotton cloth as a rakugo prop; the ear and reply comparison is a separate designed exercise.",
        "url": "https://www.gov-online.go.jp/hlj/en/june_2024/june_2024-11.html"
      },
      {
        "title": "Tenugui hand towels",
        "author": "Japan National Tourism Organization",
        "year": "n.d.",
        "note": "Describes the flat-woven cotton cloth.",
        "url": "https://www.japan.travel/en/japan-magazine/2007_tenugui/"
      },
      {
        "title": "Tenugui exhibition",
        "author": "Nikkei National Museum & Cultural Centre",
        "year": "n.d.",
        "note": "Documents cloth designs and the exhibition, co-presented by The Japan Foundation.",
        "url": "https://centre.nikkeiplace.org/exhibits/tenugui/"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "mizuhiki-read-a-gift-cord",
    "category": "art",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Mizuhiki",
    "kanji": "水引",
    "pronunciation": "mi-zu-hi-ki",
    "title": {
      "en": "Mizuhiki: Read a gift cord without guessing the occasion",
      "ta": "மிசுஹிகி: பரிசுக் கயிற்றைப் பார்த்து நிகழ்ச்சியை ஊகிக்காதீர்கள்",
      "tanglish": "Mizuhiki: Gift cord-a paarthu occasion-a guess pannaadha"
    },
    "summary": {
      "en": "Separate a visible knot or motif from what the occasion and sender’s note can tell you.",
      "ta": "கண்ணுக்குத் தெரியும் முடிச்சையும், நிகழ்ச்சி அல்லது அனுப்பியவரின் குறிப்பு சொல்லும் தகவலையும் பிரித்துப் பாருங்கள்.",
      "tanglish": "Mudichula theriyura clue-um, occasion illa sender note sollura detail-um thaniya paarunga."
    },
    "englishExplanation": "Mizuhiki are decorative paper cords. Read a gift in three passes: motif, knot and context. A crane can suggest good fortune; it does not tell you how the cord is tied. Web Japan describes the easy-to-undo bow as suitable for occasions one would welcome again, such as a birth celebration. The paper-goods maker Haibara gives wedding gifts as one use of the firm musubikiri knot, which expresses a wish not to repeat an occasion. These are documented conventions, not a way to identify the event from a photo. If the knot is hidden or the decoration is only printed, do not pretend you tested how it opens.",
    "tamilExplanation": "மிசுஹிகி என்பது காகிதத்தால் செய்யப்பட்ட அலங்காரக் கயிறு. பரிசைப் பார்க்கும்போது மூன்றைப் பிரித்துக் கவனியுங்கள்: உருவம், முடிச்சு, நிகழ்வின் சூழல். கொக்கு நல்லதிர்ஷ்டத்தைக் குறிக்கலாம்; ஆனால் கயிறு எப்படி முடிச்சிடப்பட்டது என்பதை அது சொல்லாது. எளிதாக அவிழும் வில் வடிவ முடிச்சு, குழந்தைப் பிறப்பு போன்ற மீண்டும் வரவேற்கக்கூடிய நிகழ்வுகளுக்குப் பயன்படுத்தப்படுவதாக Web Japan விளக்குகிறது. அவ்வாறு மீண்டும் நிகழ வேண்டாம் என்ற விருப்பத்தைக் காட்டும் உறுதியான முசுபிகிரி முடிச்சுக்கு, திருமணப் பரிசை ஓர் எடுத்துக்காட்டாக Haibara குறிப்பிடுகிறது. இவை பதிவுசெய்யப்பட்ட வழக்கங்கள் மட்டுமே. முடிச்சு மறைந்திருந்தாலோ அலங்காரம் அச்சாக மட்டுமே இருந்தாலோ, படத்தை வைத்து அது எப்படி அவிழும் என்று சொல்ல முடியாது.",
    "tanglishExplanation": "Mizuhiki-na paper-la senja decorative cord. Gift-a paakkumbodhu moonu vishayam thaniya paarunga: design, mudichu, occasion. Crane design good luck-a kurikkalaam; adhula irundhu mudichu eppadi pottanga-nu theriyadhu. Easy-aa avizhkkara bow knot-a, kuzhandhai pirappu maadhiri marubadiyum sandhoshamaa varaverkkara occasion-ku use pannuvaanga-nu Web Japan solradhu. Firm musubikiri knot-ku wedding gift oru example-nu paper-goods maker Haibara solraanga. Adhu andha event thirumba nadakka vendaam-ngara wish-a kaattum. Idhellaam documented custom; photo mattum paathu exact occasion-a solla mudiyaadhu. Mudichu marainjirundhaa illa design print mattum-na, eppadi avizhum-nu guess pannaadheenga.",
    "historicalBackground": "Highlighting Japan documents paper-cord craft in Iida and interviews practitioners on ceremonial and decorative uses. The sources describe multiple accounts of early origins, not a settled origin date.",
    "whyItExists": "A design can convey a conventional wish while a note or other context identifies the actual occasion.",
    "realLifePractice": "Compare a sketched motif with and without an occasion label.",
    "scienceAndPsychology": "Keep the design the same and change only the accompanying note. This exercise checks what the added context lets you conclude; it does not measure how everyone interprets a design.",
    "mythVsReality": {
      "myth": "Seeing the bird tells you what occasion the gift was for.",
      "reality": "A documented motif can suggest an association. A label, reliable record, or sender confirms the occasion."
    },
    "practicalBenefits": [
      "Describe visible features before interpreting them.",
      "Avoid passing a convention off as certainty."
    ],
    "realLifeStory": "Fictional: Kavya sees two cards with the same crane sketch. One says ‘display sample’; the other names a celebration. The note, not the crane alone, changes her account.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Read the gift design",
      "nodes": [
        "Describe the visible design",
        "Check a documented association",
        "Verify the actual occasion"
      ],
      "caption": "Each step answers a different question."
    },
    "indianAdaptation": "Use pencil and scrap paper. Choose a familiar greeting-card design for a second round, without treating it as a Japanese custom.",
    "stepByStep": [
      "Draw a crane-like shape on two cards. Keep both sketches alike.",
      "Show one unlabelled card and ask what a viewer can see or infer.",
      "Add ‘display sample’ to one card and ‘wedding gift’ to the other, as fictional labels.",
      "Ask which sentence changed because of the labels and which sentence stayed the same."
    ],
    "twoMinuteExercise": {
      "title": "Same crane, two different envelopes",
      "instruction": "Fictional cards: A has a crane, an easy-to-undo bow and a note saying ‘For your new baby.’ B shows a printed crane and no knot or note. For each, say what you see, what custom fits, and what is unknown. Worked answer: A’s bow fits the documented repeatable-celebration convention; its note names the actual occasion. B only shows a printed crane; neither a physical knot nor a wedding is established. Now remove A’s note: the convention still fits, but the exact event is unknown. குறிப்பு இல்லையெனில் நிகழ்வு உறுதியாகத் தெரியாது. Note illa-na exact occasion confirm aagaadhu."
    },
    "challenges": {
      "daily": "Label one statement observation and another interpretation.",
      "weekly": "Try the comparison with a second greeting design and a new viewer."
    },
    "commonMistakes": [
      "Reading a specific ceremony from a motif alone.",
      "Calling the classroom sketch authentic mizuhiki.",
      "Presenting one origin account as settled."
    ],
    "limitations": "The materials activity is a drawing, not craft training or a guide to ceremonial etiquette.",
    "reflectionQuestions": [
      "What remained the same after adding the note?",
      "What evidence would distinguish a shop sample from a gift?"
    ],
    "memoryTechnique": "Motif tells you what you see. Knot suggests a convention. Context can identify the event.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Crane-Shaped Mizuhiki Add Feeling to Gifts",
        "creator": "Highlighting Japan"
      }
    ],
    "citations": [
      {
        "title": "Crane-Shaped Mizuhiki Add Feeling to Gifts",
        "author": "Government of Japan, Highlighting Japan",
        "year": "2023",
        "note": "Practitioner interview on materials and crane motifs.",
        "url": "https://www.gov-online.go.jp/eng/publicity/book/hlj/html/202312/202312_05_en.html"
      },
      {
        "title": "Showing Thoughtfulness with Paper Cords",
        "author": "Government of Japan, Highlighting Japan",
        "year": "2020",
        "note": "Interview and images from the Iida Mizuhiki Association.",
        "url": "https://www.gov-online.go.jp/eng/publicity/book/hlj/html/202003/202003_03_en.html"
      },
      {
        "title": "Mizuhiki: A Beautiful Craft that Includes a Wish with Your Gift",
        "author": "Web Japan",
        "year": "n.d.",
        "note": "The gift photo caption and tying section distinguish a bow used for repeatable celebrations and a firm ceremonial knot.",
        "url": "https://web-japan.org/trends/11_fashion/fas180104.html"
      },
      {
        "title": "Kinpu: Yuihodoke and Hanamusubi",
        "author": "Haibara Online Museum",
        "year": "n.d.",
        "note": "Paper-goods maker’s account gives documented uses of the two knot forms; not evidence of universal observance.",
        "url": "https://museum.haibara.co.jp/en/products/kinpu/kinpu-kinpu/kinpu"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "tokonoma-display-versus-storage",
    "category": "art",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Tokonoma",
    "kanji": "床の間",
    "pronunciation": "to-ko-no-ma",
    "title": {
      "en": "Tokonoma: Give a display its own space",
      "ta": "தொகொனொமா: காட்சிக்குத் தனி இடம் கொடுங்கள்",
      "tanglish": "Tokonoma: Display-ku thani idam kodunga"
    },
    "summary": {
      "en": "Distinguish a display alcove from storage and test how placement changes what a viewer notices.",
      "ta": "காட்சிக்கான மாடத்தையும் பொருள் வைக்கும் இடத்தையும் வேறுபடுத்துங்கள். இடத்தை மாற்றினால் பார்ப்பவர் எதைக் கவனிக்கிறார் என்று சோதியுங்கள்.",
      "tanglish": "Display alcove-um storage space-um eppadi vera nu paarunga. Idatha maathinaa viewer edha gavanikkiraanga nu test pannunga."
    },
    "englishExplanation": "A tokonoma is a display alcove: a recessed part of the room set aside for things to look at, not simply a place to put things away. The Met’s reconstructed shōin room has a large tokonoma for displaying art. MoMA’s 1954 exhibition plan labels the alcove and adjoining shelves separately. The shape is a clue, but the documented purpose is what distinguishes the display from storage. At home, you can try the idea without building an alcove: choose one meaningful object and give it a clear spot while keeping everyday supplies elsewhere. To see whether spacing changes the first thing someone notices, keep the postcard in the same spot in two drawings. Move only the keys and receipts farther away in the second drawing. The museum explains why the alcove was used to display art; your test asks a smaller question about these two layouts.",
    "tamilExplanation": "தொகொனொமா என்பது அறைச் சுவருக்குள் சற்றே உள்ளடங்கிய காட்சி மாடம். பொருள்களைச் சேமிப்பதற்காக அல்ல; பார்த்து ரசிப்பதற்காக ஒதுக்கப்பட்ட இடம். மெட்ரோபாலிட்டன் அருங்காட்சியகத்தின் ஷோயின் அறை மறுவடிவத்தில் கலைப்பொருட்களுக்குப் பெரிய காட்சி மாடம் உள்ளது. நவீனக் கலை அருங்காட்சியகத்தின் 1954 வரைபடத்தில் மாடமும் அருகிலுள்ள அலமாரியும் தனித்தனியாகக் குறிக்கப்பட்டுள்ளன. வடிவம் ஒரு குறிப்பு; எதற்குப் பயன்படுத்துகிறார்கள் என்பதே முக்கிய வேறுபாடு. வீட்டில் கட்டுமானம் எதுவும் வேண்டாம். உங்களுக்கு அர்த்தமுள்ள ஒரு பொருளுக்குத் தனி இடம் கொடுத்து, அன்றாடப் பொருள்களை வேறு இடத்தில் வைக்கலாம். இடைவெளி கவனத்தை மாற்றுகிறதா என்று பார்க்க, இரு படங்களிலும் அஞ்சல் அட்டையை அதே இடத்தில் வையுங்க. இரண்டாவது படத்தில் சாவிகளையும் ரசீதுகளையும் மட்டும் தள்ளி வையுங்க. அருங்காட்சியகம் அந்த இடத்தின் பயன்பாட்டை விளக்குகிறது; நம் பயிற்சி இந்த இரண்டு அமைப்புகளை மட்டும் ஒப்பிடுகிறது.",
    "tanglishExplanation": "Tokonoma-na room wall-kulla konjam ulle irukkura display alcove. Saamaana store panra idam mattum illa; paarthu rasikka othukkuna idam. The Met oda recreated shōin room-la art kaatta periya tokonoma irukku. MoMA oda 1954 plan-la alcove-um pakkathula irukkura shelves-um separate-aa label pannirukkaanga. Shape oru clue; edhukku use panraanga-ngaradhudhaan main difference. Veetla alcove katta vendaam. Unakku meaning irukkura oru porulukku clear-aa oru idam koduthu, daily-use items-a vera idathula vechu paaru. Gap first notice panra item-ai maathudha nu paakka, rendu drawings-layum postcard-ai adhe spot-la vaiyunga. Second drawing-la keys-um receipts-um mattum thalli vaiyunga. Museum andha alcove edhukkunu solludhu; namma test indha rendu layouts-ai mattum compare pannudhu.",
    "historicalBackground": "The Met’s room was built in 1989, modeled on the main room of a guest residence built in 1600 near Lake Biwa. The museum describes the display alcove becoming an important feature of formal rooms. This is evidence about a building tradition, not a survey of present-day homes.",
    "whyItExists": "A dedicated display zone makes the selected objects part of how the room is presented, not just how it is furnished.",
    "realLifePractice": "Use two quick room sketches with the same objects to compare a mixed shelf with a separately placed display item.",
    "scienceAndPsychology": "This is an informal comparison. Keep the postcard position, the drawing size, and the question the same. Reverse the drawing order with a second viewer if possible. A different first answer is a clue to investigate, not proof that spacing alone caused it.",
    "mythVsReality": {
      "myth": "Any recessed shelf is a tokonoma.",
      "reality": "A recess is a shape. The tokonoma in the documented examples is a display alcove with a specific role in the room."
    },
    "practicalBenefits": [
      "Separate a place for looking from a place for reaching or storing.",
      "Use purpose as well as shape to interpret a room feature."
    ],
    "realLifeStory": "Fictional: Meena puts a postcard among receipts and keys. Her friend calls the zone a drop-off spot. Meena moves the same postcard to an empty corner and asks what looks intentionally displayed. The postcard was unchanged; its placement and neighbours changed.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Read the room feature",
      "nodes": [
        "Find the recess",
        "Check what was set there",
        "Distinguish display from storage"
      ],
      "caption": "Use the room plan or a label to confirm a purpose when appearance alone is ambiguous."
    },
    "indianAdaptation": "Clear a safe corner of a shelf and display a postcard or paper drawing. Keep it reversible and call it a display spot, not a tokonoma. A sketch works if shelf space is scarce.",
    "stepByStep": [
      "Draw one postcard at the same location and size on two identical shelf sketches.",
      "In A, put two keys and two receipts close to the postcard. In B, move those same four items farther away without adding or removing anything.",
      "Show one drawing at a time and ask the same question: What did you notice first? With another viewer, reverse the presentation order.",
      "Write down the first answers. Separate what you observed from why you think it happened."
    ],
    "twoMinuteExercise": {
      "title": "Same postcard, different neighbors",
      "instruction": "Draw the same postcard at the same spot twice. Place keys and receipts close in A and farther away in B. Ask what someone noticed first in each. Worked example: if they name the postcard both times, this comparison shows no change in their first answer; it does not prove spacing never matters."
    },
    "challenges": {
      "daily": "Choose one place in your room and label its intended purpose: display, storage or both.",
      "weekly": "Without rereading, explain why a niche is not enough evidence. Apply your explanation to a photo of a different room."
    },
    "commonMistakes": [
      "Calling every recessed shelf a tokonoma.",
      "Assuming all Japanese homes have one.",
      "Claiming your two sketches prove a general law of attention."
    ],
    "limitations": "This is an informal paper comparison, not a test of Japanese preferences or a reconstruction. Moving objects also changes their position in the drawing, so do not assign a result to empty space alone.",
    "reflectionQuestions": [
      "What did you change between the drawings, and what stayed the same?",
      "If the recess is empty, what other evidence could tell you what it was designed for?"
    ],
    "memoryTechnique": "Shape is a clue. Purpose is the answer.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Shōin Room",
        "creator": "The Metropolitan Museum of Art"
      },
      {
        "type": "Book",
        "title": "Japanese Exhibition House",
        "creator": "The Museum of Modern Art"
      }
    ],
    "citations": [
      {
        "title": "Shōin Room",
        "author": "The Metropolitan Museum of Art",
        "year": "1989 (installation)",
        "note": "The collection record distinguishes the 1989 reconstruction from its 1600 model and documents artwork display.",
        "url": "https://www.metmuseum.org/art/collection/search/640986"
      },
      {
        "title": "Japanese Exhibition House, 1954",
        "author": "The Museum of Modern Art",
        "year": "1954",
        "note": "The exhibition floor-plan key identifies the tokonoma and adjoining shelves separately.",
        "url": "https://assets.moma.org/documents/moma_catalogue_2711_300380245.pdf#page=3"
      },
      {
        "title": "Highlighting Japan, New Year’s Issue",
        "author": "Government of Japan",
        "year": "2025",
        "note": "Page 17 documents one New Year display with kagami mochi and defines the traditional alcove.",
        "url": "https://www.gov-online.go.jp/en/assets/HIGHLIGHTING_Japan_New_Years_Issue_2025.pdf#page=17"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "toriniwa-route-and-work",
    "category": "art",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Tōriniwa",
    "kanji": "通り庭",
    "pronunciation": "toh-ri-ni-wa",
    "title": {
      "en": "Tōriniwa: A passage that also does work",
      "ta": "தோரினிவா: நடப்பதற்கும் வேலை செய்வதற்குமான பாதை",
      "tanglish": "Tōriniwa: Nadakkavum velai seiyavum oru passage"
    },
    "summary": {
      "en": "Use a floor plan to tell what connects the front to the back and where work happens along the way.",
      "ta": "முன்பகுதியையும் பின்பகுதியையும் இணைக்கும் பாதையையும், அதன் வழியில் வேலை நடக்கும் இடத்தையும் வரைபடத்தில் கண்டுபிடியுங்கள்.",
      "tanglish": "Front-um back-um edhu connect pannudhu, vazhiyila endha idathula velai nadakkudhu-nu plan-la paarunga."
    },
    "englishExplanation": "Start at the street entrance of a traditional Kyoto townhouse. In the layout described by Kyoto City, a long earthen-floor strip runs toward the back. That strip is the tōriniwa. The city describes work or meeting visitors at the front and cooking farther along. So read two things separately: the route people take and the work that happens alongside it. The city guide describes a small courtyard between rooms under a separate entry. A photo of a garden alone cannot tell you where the passage runs.",
    "tamilExplanation": "கியோட்டோவின் பாரம்பரிய நகர வீட்டைத் தெரு வாசலிலிருந்து பாருங்கள். கியோட்டோ நகரம் விளக்கும் அமைப்பில், நீளமான மண் தரைப் பாதை வீட்டின் பின்பகுதி வரை செல்கிறது. அதுதான் தோரினிவா. முன்பகுதியில் வேலை செய்வதும் விருந்தினரைச் சந்திப்பதும், உள்ளே தள்ளிச் சமையல் செய்வதும் அந்த விளக்கத்தில் இடம்பெறுகின்றன. மக்கள் செல்லும் பாதையையும் பாதையின் ஓரத்தில் நடக்கும் வேலையையும் தனித்தனியாகக் குறியுங்கள். அறைகளுக்கு இடையிலுள்ள சிறிய முற்றத்தை நகர வழிகாட்டி தனியாக விளக்குகிறது. தோட்டத்தின் படம் மட்டும் பாதை எங்கு செல்கிறது என்று சொல்லாது.",
    "tanglishExplanation": "Kyoto townhouse-a street entrance-lendhu paarunga. Kyoto City kaattura layout-la, mann tharai irukkura neelamaana passage veettoda pin pakkam varaikkum pogudhu. Adhudhaan tōriniwa. Front-la velai seiradhu illa visitors-a meet panradhu; konjam ulle cooking area. Rendu vishayatha thanithaniya paarunga: makkal pora vazhi, andha vazhi pakkathula nadakkura velai. Rooms naduvula irukkura small courtyard-a city guide thaniya kaattudhu. Garden photo mattum paathu passage enga pogudhunu solla mudiyadhu.",
    "historicalBackground": "Kyoto City’s heritage guide describes several varieties of townhouse; it does not claim one universal plan. The Saga Toriimoto Town Preservation Center occupies a restored Meiji-period townhouse. Its museum listing documents a front-to-rear passage and a kitchen area with a hearth and well.",
    "whyItExists": "A strip running into a deep house connects areas that serve different purposes. The documented Kyoto example shows how the same passage can support both movement and work.",
    "realLifePractice": "On paper, label where you walk and where you stop to do a task. Use different symbols so a work point is not mistaken for the route itself.",
    "scienceAndPsychology": "Floor plans describe possible movement, not people’s observed behavior. A blocked route on a sketch illustrates a layout constraint; it does not measure how people actually moved or worked in historic houses.",
    "mythVsReality": {
      "myth": "If the name contains niwa, it must mean a planted garden.",
      "reality": "Here the documented feature is a ground-level passage. Check the plan and function, not just one part of the name."
    },
    "practicalBenefits": [
      "Distinguish a continuous route from a nearby room or courtyard.",
      "Explain how a passage can support work without calling the whole strip a kitchen."
    ],
    "realLifeStory": "Fictional: Kavya has a picture of a stove and labels the whole area Kitchen. A wider plan shows a line from entrance to rear. She keeps the stove marker but adds a movement arrow. The stove still tells her where cooking happened; the arrow answers a different question.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Trace the passage before naming it",
      "nodes": [
        "Street entrance",
        "Front work area",
        "Cooking point along the passage",
        "Rear of house"
      ],
      "caption": "One schematic route based on the Kyoto guide, not a measured floor plan."
    },
    "indianAdaptation": "Sketch your home from the front door to the back of the main room. Mark one activity point next to that route. Keep existing exits and walking paths clear; do not move items into the passage.",
    "stepByStep": [
      "Draw Front and Rear. Join them with an unbroken line.",
      "Place a dot for cooking beside the line and a separate box for a courtyard.",
      "Erase the cooking dot only. Explain why the movement line still exists.",
      "Now cut the line on the drawing. Say which evidence changed: the route, not the location of the former cooking point."
    ],
    "twoMinuteExercise": {
      "title": "The stove is gone. Is the route gone too?",
      "instruction": "The plan still shows a continuous ground-floor strip from the entrance to the rear after the stove marker is removed. Can you still identify the passage? Answer: yes, its endpoints and continuity are still marked. What changed is the evidence for a cooking activity, not the route itself."
    },
    "challenges": {
      "daily": "Mark one walk-through point and one stop-and-work point in a familiar room sketch.",
      "weekly": "Return to the two official sources. Identify one feature of the preserved house and one statement about the broader townhouse pattern. Explain why the two are not interchangeable."
    },
    "commonMistakes": [
      "Calling a planted courtyard the tōriniwa without checking the route.",
      "Calling the entire passage a kitchen because a hearth sits nearby.",
      "Assuming the preserved house represents every Japanese home."
    ],
    "limitations": "The lesson interprets two public Kyoto heritage records. The sketches do not establish exact historic dimensions, traffic, ventilation, or modern building requirements.",
    "reflectionQuestions": [
      "Which evidence shows the route, and which evidence shows cooking?",
      "Could a photo show a hearth but leave the route unknown? Why?"
    ],
    "memoryTechnique": "Line for travel. Dot for work.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Kyoto Machiya and Living Culture",
        "creator": "Kyoto City"
      },
      {
        "type": "Article",
        "title": "Kyoto City Saga Toriimoto Town Preservation Center",
        "creator": "Kyoto Museums Association"
      }
    ],
    "citations": [
      {
        "title": "Kyo-machiya and Its Living Culture (Japanese)",
        "author": "Kyoto City",
        "year": "Undated",
        "note": "The 通り庭 and 坪庭・奥庭 sections distinguish passage, front work and cooking from the courtyards.",
        "url": "https://kyoto-bunkaisan.city.kyoto.lg.jp/kyotoisan/nintei-theme/kyoumachiya.html"
      },
      {
        "title": "Kyoto City Saga Toriimoto Town Preservation Center",
        "author": "Kyoto Museums Association",
        "year": "Undated",
        "note": "Documents a restored Meiji house with a front-to-rear passage, hearth and well.",
        "url": "https://kyoto-museums.city.kyoto.lg.jp/en/museum/608/"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "kumiodori-three-story-cues",
    "category": "art",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Kumiodori",
    "kanji": "組踊",
    "pronunciation": "koo-mee-oh-doh-ree",
    "title": {
      "en": "Kumiodori: Follow three story cues",
      "ta": "குமியொடோரி: கதையின் மூன்று குறிப்புகள்",
      "tanglish": "Kumiodori: Kadhaiya moonu cues-la follow pannunga"
    },
    "summary": {
      "en": "Separate what words, music and movement tell you in Okinawan musical theatre.",
      "ta": "ஒகினாவா இசை நாடகத்தில் சொல், இசை, அசைவு தரும் தகவலைத் தனித்தனியாகப் பாருங்கள்.",
      "tanglish": "Okinawa musical theatre-la vaarthai, music, movement enna solludhunu thanithaniya paarunga."
    },
    "englishExplanation": "Kumiodori is a musical theatre tradition from Okinawa. National Theatre Okinawa describes words, music and dance working together to carry a story. UNESCO describes a distinctive rhythm in the words and accompaniment on a traditional three-stringed instrument. Try recording three kinds of evidence: what a line states, what changes in the music, and what the performer does. A pause can tell you that an action stopped; it does not, on its own, prove why.",
    "tamilExplanation": "குமியொடோரி ஒகினாவாவின் இசை நாடக மரபு. சொல், இசை, நடனம் மூன்றும் சேர்ந்து கதையை நகர்த்துவதாக ஒகினாவா தேசிய அரங்கம் விளக்குகிறது. வசனத்தின் தனித்த ஓசையையும் மூன்று நரம்புகள் கொண்ட மரபுக் கருவியின் துணையையும் யுனெஸ்கோ குறிப்பிடுகிறது. வசனம் என்ன சொல்கிறது, இசையில் என்ன மாறுகிறது, நடிகர் என்ன செய்கிறார் என்று தனித்தனியாகக் குறியுங்கள். நடிகர் நின்றது தெரிந்தாலும், ஏன் நின்றார் என்பது அதிலிருந்து மட்டும் தெரியாது.",
    "tanglishExplanation": "Kumiodori oru Okinawa musical theatre tradition. Vaarthai, music, dance moonum serndhu kadhaiya kondu pogudhunu National Theatre Okinawa solludhu. UNESCO, dialogue-oda thani rhythm-aiyum moonu string irukkura instrument-aiyum kurippidudhu. Enna sonnaanga, music-la enna maaruchu, performer enna senjaanga-nu moonu column-la ezhudhunga. Oruvar ninnadhai paarkkalaam; edhukkaaga ninnaangannu adhai mattum vechu solla mudiyadhu.",
    "historicalBackground": "National Theatre Okinawa dates the first performance to 1719 and credits Tamagusuku Chokun. It describes a Ryukyuan foundation and influences from mainland Japanese performing arts and Chinese theatre.",
    "whyItExists": "The tradition originated at the Ryukyu court in a setting that included welcoming visiting Chinese envoys. Its form conveys a story through several coordinated kinds of cues.",
    "realLifePractice": "Take any short scene. Write three observations before interpreting the character’s motivation.",
    "scienceAndPsychology": "The columns separate observations from inferences. This is a reading exercise, not a claim about brain mechanisms or audience psychology.",
    "mythVsReality": {
      "myth": "Dance is the only part that carries the story.",
      "reality": "The theatre describes words, music and dance working together."
    },
    "practicalBenefits": [
      "Notice which part of a performance supplies each clue.",
      "Say what alternative explanations are still possible."
    ],
    "realLifeStory": "Fictional: Priya sees a performer stop and writes “afraid.” Her friend notes a spoken instruction to wait. Priya revises her note: the stop is visible, waiting has textual support, and fear is not established.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Three cues, one scene",
      "nodes": [
        "Words: what is stated",
        "Music: what is heard",
        "Movement: what is seen",
        "Interpretation: what remains uncertain"
      ],
      "caption": "A note-taking sequence, not a claim that the cues happen in this order."
    },
    "indianAdaptation": "Use a familiar Tamil stage scene or an imagined scene. Compare how you collect clues, not whether the two theatre traditions are equivalent.",
    "stepByStep": [
      "Draw three columns: words, music, movement.",
      "Write one observation in each column.",
      "Remove the spoken line and reread your notes.",
      "Underline the conclusion that now lacks support."
    ],
    "twoMinuteExercise": {
      "title": "Same pause, missing line",
      "instruction": "Fictional scene: someone says “Wait here,” a held note sounds, and a performer stops. Cross out the line. Can you still say the performer stopped? Yes. Can you still say they were told to wait? No; neither a held note nor a visible stop supplies that instruction."
    },
    "challenges": {
      "daily": "Write one observation and one possible interpretation of a scene you know.",
      "weekly": "Compare the National Theatre and UNESCO entries. Mark one historical claim and one claim about the form."
    },
    "commonMistakes": [
      "Treating a change in music as a verbatim instruction.",
      "Naming a motive from a single gesture.",
      "Assuming this fictional exercise is an authentic excerpt."
    ],
    "limitations": "No performance is reconstructed. Cue meanings vary by scene and cannot be assigned fixed translations here.",
    "reflectionQuestions": [
      "Which cue actually said to wait?",
      "What would help you distinguish fear from obedience?"
    ],
    "memoryTechnique": "Words state. Music sounds. Movement shows.",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Kumiodori",
        "creator": "National Theatre Okinawa"
      },
      {
        "type": "Article",
        "title": "Kumiodori, traditional Okinawan musical theatre",
        "creator": "UNESCO"
      }
    ],
    "citations": [
      {
        "title": "Kumiodori (Japanese)",
        "author": "National Theatre Okinawa",
        "year": "Undated",
        "note": "Documents the 1719 performance, its court setting, and the components of the form.",
        "url": "https://www.nt-okinawa.or.jp/okinawan-traditional-performing-arts/kumiodori"
      },
      {
        "title": "Kumiodori, traditional Okinawan musical theatre",
        "author": "UNESCO",
        "year": "2010",
        "note": "Inscription record describes the form, musical accompaniment and language.",
        "url": "https://ich.unesco.org/en/RL/kumiodori-traditional-okinawan-musical-theatre-00405"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  },
  {
    "id": "jichikai-read-a-neighborhood-notice",
    "category": "skills",
    "priority": "Useful",
    "durationMin": 7,
    "jpName": "Jichikai",
    "kanji": "自治会",
    "pronunciation": "jee-chee-kai",
    "title": {
      "en": "Jichikai: Read a neighborhood notice",
      "ta": "ஜிச்சிகை: குடியிருப்புப் பகுதி அறிவிப்பைப் படிப்பது",
      "tanglish": "Jichikai: Area notice-a padikka kathukkonga"
    },
    "summary": {
      "en": "Separate who organizes a local activity, who can take part, and what the notice leaves unstated.",
      "ta": "ஒரு உள்ளூர் நிகழ்வை நடத்துவது யார், யார் பங்கேற்கலாம், அறிவிப்பில் எது குறிப்பிடப்படவில்லை என்று பிரித்துப் பாருங்கள்.",
      "tanglish": "Activity-a yaar nadathuraanga, yaar kalandhukkalaam, notice-la enna sollala-nu thaniya paarunga."
    },
    "englishExplanation": "Jichikai is a term used for a neighborhood association. Kobe’s Nada Ward gives examples of local groups maintaining shared spaces, holding disaster drills and organizing social events. A notice can show who is organizing one activity without telling you who may join the association or whether residents must attend. Read the organizer, audience and requested action as separate clues. If the audience is missing, mark it as unknown.",
    "tamilExplanation": "ஜிச்சிகை என்பது குடியிருப்புப் பகுதி சங்கத்தைக் குறிக்கும் ஒரு சொல். கோபே நகரின் நாடா வார்டு, பொதுப் பகுதிகளைப் பராமரித்தல், பேரிடர் ஒத்திகை, சமூக நிகழ்ச்சிகள் ஆகியவற்றை உதாரணமாகத் தருகிறது. ஒரு நிகழ்ச்சியை யார் நடத்துகிறார்கள் என்று அறிவிப்பில் இருந்தாலும், சங்கத்தில் யார் சேரலாம் அல்லது நிகழ்ச்சியில் பங்கேற்பது கட்டாயமா என்று அதிலிருந்து மட்டும் தெரியாது. நடத்துபவர், அழைக்கப்படுபவர், செய்ய வேண்டிய செயல் ஆகியவற்றைத் தனித்தனியாகக் குறியுங்கள்.",
    "tanglishExplanation": "Jichikai-na oru neighborhood association. Kobe-oda Nada Ward, shared space maintenance, disaster drill, social event maadhiri examples kudukkudhu. Oru event-a yaar nadathuraangannu notice-la irundhaalum, association-la yaar seralaam illa event compulsory-aa-nu adhai mattum vechu solla mudiyaadhu. Organizer, audience, requested action moonaiyum thanithaniya paarunga.",
    "historicalBackground": "This lesson uses present-day local guidance from Kobe. It does not establish a national timeline or a single origin.",
    "whyItExists": "Kobe’s handbook describes neighborhood associations as one way for residents to discuss local concerns and coordinate practical responses.",
    "realLifePractice": "On a sample notice, underline the organizer, circle the stated audience and box the requested action. Use a question mark for missing information.",
    "scienceAndPsychology": "The worksheet separates literal notice wording from inference. It does not claim that association membership improves well-being.",
    "mythVsReality": {
      "myth": "If an association runs an event, everyone in the area must participate.",
      "reality": "The organizer’s name alone does not tell you who is invited or what is required."
    },
    "practicalBenefits": [
      "Avoid mistaking an organizer for a rule-maker.",
      "Identify one concrete question to ask before acting."
    ],
    "realLifeStory": "Fictional: Meena sees a cleaning notice with the association name. She checks the recipient line before deciding whether it is an open invitation. It names members only; she does not infer a rule for other residents.",
    "diagramType": "stages",
    "diagramData": {
      "title": "Read three lines",
      "nodes": [
        "Organizer: who is running it?",
        "Audience: whom does this notice address?",
        "Action: what does it ask them to do?",
        "Gap: what needs confirmation?"
      ],
      "caption": "One clue cannot stand in for another."
    },
    "indianAdaptation": "Try the same worksheet on an apartment meeting notice or street clean-up flyer in Tamil Nadu. Compare the wording, not the legal status of the groups.",
    "stepByStep": [
      "Underline the organizer.",
      "Circle any stated audience.",
      "Box the exact requested action.",
      "Write one question the text cannot answer."
    ],
    "twoMinuteExercise": {
      "title": "Same organizer, different audience",
      "instruction": "Fictional notices both name the Pine Lane Association. A says “All neighbors welcome to help with the cleanup.” B says “Members: please bring gloves to the cleanup.” A explicitly welcomes neighbors; B addresses members. B alone does not say whether non-members are barred. Ask the organizer if you want to join B."
    },
    "challenges": {
      "daily": "Read one public notice and mark one unstated detail.",
      "weekly": "Compare two sample activity notices with the same organizer. Explain one difference using their actual audience wording."
    },
    "commonMistakes": [
      "Treating the group name as proof of mandatory attendance.",
      "Reading a message addressed to members as a ban on everyone else.",
      "Applying one Kobe example to every area in Japan."
    ],
    "limitations": "Rules, organizations and invitations vary by area and event. This is a notice-reading exercise, not legal advice or a report on any real invitation.",
    "reflectionQuestions": [
      "Which words directly identify the audience?",
      "What would you need to know before assuming attendance is required?"
    ],
    "memoryTechnique": "Who runs it? Who is addressed? What is asked?",
    "recommendedResources": [
      {
        "type": "Article",
        "title": "Neighborhood associations and management groups",
        "creator": "Kobe City, Nada Ward"
      },
      {
        "type": "Article",
        "title": "Neighborhood association handbook",
        "creator": "Kobe City"
      }
    ],
    "citations": [
      {
        "title": "Neighborhood associations and management groups (Japanese)",
        "author": "Kobe City, Nada Ward",
        "year": "2026",
        "note": "Lists examples of activities in the ward.",
        "url": "https://www.city.kobe.lg.jp/c63604/kuyakusho/nadaku/chiiki/jichikai.html"
      },
      {
        "title": "Neighborhood association handbook, p. 5 (Japanese)",
        "author": "Kobe City",
        "year": "2024",
        "note": "Describes associations and the local concerns they can address.",
        "url": "https://www.city.kobe.lg.jp/documents/1408/jichikaihandbook-main202403.pdf#page=5"
      }
    ],
    "tamilAudio": {
      "quickScript": [],
      "deepScript": []
    }
  }
];
