type StoryCopy = readonly [title: string, subtitle: string];

// Stories keep their IDs and reporting when they appear in another edition.
export const realPublisherStoryCopy: Partial<Record<string, Partial<Record<string, StoryCopy>>>> = {
  'daily-mail': {
    city: [
      'The street that took on the school-run traffic',
      'What began with a few planters gave children space to ride and brought shoppers back to the corner café.',
    ],
    'corn-exchange-food-hall': [
      'The £3m makeover bringing a Victorian landmark back to life',
      'After six years empty, Northgate’s Corn Exchange is making room for 12 independent kitchens, a bakery and a bar.',
    ],
    'smart-plug-savings': [
      'The simple plug trick that could trim your electricity bill',
      'We put the gadgets quietly using power overnight on a timer to see what difference it made.',
    ],
    'thursday-swimmers': [
      'Meet the swimmers who start Thursday in an icy river',
      'They are aged 31 to 83 and have been meeting at dawn for 11 years. The hot tea is a big part of the ritual.',
    ],
    'edna-fun-run': [
      'Great-gran Edna, 92, makes fun run history',
      'Three generations of her family cheered as she became the oldest person to finish the Brightsea course.',
    ],
    'baking-show-complaints': [
      'One soggy tart, more than 3,000 complaints',
      'Viewers of Rise to the Occasion are up in arms after favourite Dev was sent home over an underbaked tart.',
    ],
    'walk-in-clinic': [
      'The front-desk change cutting queues at a busy clinic',
      'At Riverside Health Centre, a nurse sees every patient first and sends them to the person who can help.',
    ],
    'first-frost': [
      'What the first frost left behind before breakfast',
      'Autumn arrived a fortnight late in the meadows below Hollins Lane, where the grass turned white before sunrise.',
    ],
    'deckchairs-number-one': [
      'From a beach hut to No 1: the band that beat the odds',
      'The Deckchairs spent ten summers playing Brightsea pier. Now they are turning down festival offers.',
    ],
    'honest-ad': [
      'The local advert that tells you the deal up front',
      'One publisher is testing whether a clear offer does a better job of holding readers’ attention.',
    ],
    'small-brands': [
      'Why this bookshop is spending its ad budget close to home',
      'An independent bookseller started with a map of the streets its customers can walk from.',
    ],
  },
  'the-guardian': {
    'water-watch': [
      'The volunteers building a public record of their river',
      'By returning to the same stretches of water and logging what changes, residents are turning concern into evidence.',
    ],
    'last-train': [
      'On the last train with the people who work after dark',
      'Cleaners, cooks and theatre workers share a carriage at the end of a shift, when most of the city is already home.',
    ],
    'late-night-library': [
      'What a library can offer when it stays open after work',
      'Northgate will trial 10pm weekday closing, opening up a free, warm place to study for people whose days run late.',
    ],
    'thousand-trees': [
      'How schoolchildren took on a bare stretch of ring road',
      'A thousand saplings went into the verge in a week, with the help of families and the council’s parks team.',
    ],
    'after-dark': [
      'What happens when an art trail takes over the high street?',
      'A laundrette, florist and upstairs print studio are among the stops on a trail designed for anyone to wander into.',
    ],
    'river-walk': [
      'The overlooked river path that gives a town room to breathe',
      'A walking group has mapped the benches, level stretches and ways back to the shops along a muddy waterside route.',
    ],
    'cinema-club': [
      'The film club where the argument is part of the ticket',
      'A borrowed hall and a single projector have brought a monthly audience together to watch and then talk.',
    ],
    music: [
      'The 80-capacity music venue making a case for staying small',
      'Volunteers, £8 tickets and a small fund for support acts keep a roomful of live music within reach.',
    ],
    'repair-club': [
      'At Saturday repair club, an old laptop is worth a second look',
      'Volunteers help people diagnose faults and work out when a repair makes more sense than a replacement.',
    ],
    'local-newsletter': [
      'Can one email a day bring local news closer to home?',
      'An independent newsletter covers council decisions, roadworks and the questions readers most want answered.',
    ],
    'audio-stories': [
      'What changes when reporters read their own stories aloud?',
      'A small newsroom is trying three short reports with transcripts, designed to fit the walk to the station.',
    ],
    culture: [
      'In praise of the record shop recommendation',
      'At one shop, handwritten notes and a conversation at the counter can still lead to a record you wouldn’t find alone.',
    ],
  },
  'the-sun': {
    sport: [
      'Everyone gets a game at this Sunday side',
      'The rotation rule cost them a promotion push, but the crowds turned up and a perennial sub finally scored.',
    ],
    'floodlit-fridays': [
      'Friday night lights are a win for grassroots football',
      'A later kick-off, a muddy pitch and a queue for chips are pulling families through the turnstiles.',
    ],
    'kit-room': [
      'Boot swap keeps kids on the pitch',
      'Outgrown pairs go straight back into play at the club where families can pick up kit that fits.',
    ],
    'wolves-derby-thriller': [
      'Gallagher kicks Wolves top in derby nail-biter',
      'The Ashford fly-half slotted the winning penalty with two minutes left against Kingsbridge.',
    ],
    last: [
      'One last tune? Try telling that to this disco',
      'The neighbourhood dance was due to finish at nine. Then the room heard its favourite song.',
    ],
    'arcadia-price-rise': [
      'Arcadia console price is going up by £30',
      'The rise kicks in on 1 December. Here’s who might want to buy before then and who can hold off.',
    ],
    'borrow-a-bike': [
      'Fancy a ride? Pick up the key and go',
      'A neighbourhood bike library is keeping it simple with online booking and keys from a local shop.',
    ],
    'cafe-table': [
      'The café table where a cuppa comes with a chat',
      'Regulars can pull up a chair under a little sign that makes it easier to say hello.',
    ],
  },
  'the-times': {
    local: [
      'The library of things helping neighbours share the cost',
      'From power tools to camping gear, a lending scheme gives households access to things they rarely need to own.',
    ],
    'market-hall': [
      'Northgate market returns with shorter leases for traders',
      'The council is reopening the old hall in stages, giving new stallholders time to build a regular trade.',
    ],
    'bus-route': [
      'Bus timetable redrawn around work and hospital journeys',
      'A council trial includes an earlier departure for hospital staff and a route that reaches the clinic.',
    ],
    'high-street': [
      'Vacant high-street shop gives traders six weeks to test ideas',
      'A shared shopfront and predictable rent allow small businesses to try selling in person before committing to a lease.',
    ],
    'bell-lane-clockmaker': [
      'A final climb for the man who kept St Bride’s on time',
      'Arthur Penrose has wound the church clock by hand every Saturday for 42 years. Now he is passing on the key.',
    ],
    'ashcombe-choir': [
      'Ashcombe Singers return to a full house after 20 years',
      'A music teacher came home to find her mother’s old scores and decided the village should sing them again.',
    ],
    'amara-diallo': [
      'Amara Diallo serves her way past top seed at Northgate',
      'The 19-year-old wildcard hit nine aces and did not face a break point in a 6–3, 6–4 win.',
    ],
    'hollins-green-cricket': [
      'How Hollins Green became a nursery for county cricket',
      'Three professionals came through a village club with one pitch, 140 juniors and no paid coaches.',
    ],
    'contextual-advertising': [
      'Advertisers return to buying against the subject of a story',
      'Specialist publishers stand to benefit as buyers shift budgets, though proving performance remains difficult.',
    ],
    'fernway-audio-budget': [
      'Outdoor retailer cuts social media spending in push into audio',
      'Fernway has halved its social budget and says radio and podcasts are bringing in more sales.',
    ],
    'northlight-strategy-chief': [
      'Northlight appoints new strategy chief to bring teams together',
      'Marcus Ade wants planners working alongside the people responsible for closing deals.',
    ],
    'podcast-ad-prices': [
      'Podcast advertising rates hold up as video audiences grow',
      'A survey of media buyers finds steady podcast prices as rates soften elsewhere in digital advertising.',
    ],
  },
  'good-housekeeping': {
    'supper-club': [
      'What a neighbourhood supper club can teach us about hosting',
      'Ingredient cards, big pots of soup and a shop-bought pudding make everyone feel welcome around the table.',
    ],
    'quiet-phone': [
      'How to make your phone less distracting in one weekend',
      'Keep maps and messages from family. Start by turning off the shopping alerts you never asked for.',
    ],
    'family-archive': [
      'A simple way to save your family’s old photos and stories',
      'Start with five favourites and ask someone who remembers what was happening when they were taken.',
    ],
    weekend: [
      'An easy weekend outing that starts at your local bus stop',
      'Try a route you’ve never taken, leave an hour free and give yourself permission to get off somewhere new.',
    ],
    'first-five-k': [
      'What to expect when you run your first 5K',
      'At one welcoming Saturday running group, a volunteer stays alongside beginners all the way to the finish.',
    ],
    'nimbus-buds-3': [
      'Would we pack the Nimbus Buds 3 for a holiday?',
      'We tried their live translation over coffee. It impressed us, although the fit was less convincing on a run.',
    ],
    'new-phone-settings': [
      'Five settings worth changing before you set up a new phone',
      'Spend ten minutes checking the defaults so your battery, privacy and notifications work the way you want.',
    ],
  },
  'the-globe-and-mail': {
    'first-frost': [
      'A late first frost changes the look of the water meadows',
      'Below Hollins Lane, the season’s first frost arrived two weeks later than usual, leaving the grass white along the brook.',
    ],
    'water-watch': [
      'Citizen river monitoring puts local observations on the record',
      'Volunteers are publishing dated readings and photographs, with specialists helping them explain the limits of the data.',
    ],
    'corn-exchange-food-hall': [
      'A restored landmark puts independent food businesses under one roof',
      'The £3-million rehabilitation of Northgate’s Corn Exchange will make room for a dozen kitchens and a bakery.',
    ],
    'bus-route': [
      'A bus trial puts shift workers at the centre of route planning',
      'A revised timetable targets missed connections, early hospital shifts and a clinic the old route did not reach.',
    ],
    'thousand-trees': [
      'School planting project turns a roadside verge into a future woodland',
      'Pupils planted 1,000 trees in a week with support from families and the municipal parks team.',
    ],
    'market-hall': [
      'Short leases offer small traders a foothold in a revived public market',
      'The Northgate hall is reopening in phases, with transparent costs and room for sellers to test local demand.',
    ],
    'ashcombe-choir': [
      'A former choir’s sheet music brings a new generation to the hall',
      'The Ashcombe Singers are back after 20 years, led by a music teacher whose mother once sang in the group.',
    ],
    'thursday-swimmers': [
      'For a group of river swimmers, winter is part of the appeal',
      'Eleven years into their Thursday routine, a dawn swim and a flask of tea still draw regulars of all ages.',
    ],
    'late-night-library': [
      'Northgate tests longer library hours using savings on heating',
      'The year-long pilot will keep study space and Wi-Fi available until 10 p.m. on weekdays.',
    ],
    'river-walk': [
      'What it takes to make a riverside walk accessible',
      'Volunteers have marked level stretches, benches and exits, and check conditions before leading people down to the water.',
    ],
  },
  'toronto-star': {
    'late-night-library': [
      'A place to study after dark as Northgate library shifts its hours',
      'Students, parents and shift workers asked for a warm, free place to go. A year-long trial will keep the library open until 10 p.m.',
    ],
    local: [
      'Need a drill for the weekend? This library has one',
      'A volunteer-run lending library is helping neighbours tackle home projects without buying tools they’ll use once.',
    ],
    'walk-in-clinic': [
      'Patients are getting seen sooner at this walk-in clinic',
      'A nurse at the front desk helps people find the right care as soon as they arrive at Riverside Health Centre.',
    ],
    'floodlit-fridays': [
      'The Friday fixture that brought families back to the stands',
      'A local club tried a later kickoff and found kids in school sweaters cheering from behind the goal.',
    ],
    'water-watch': [
      'Neighbours keep watch on a river they want to understand',
      'Volunteers revisit the same spots and share their records, with help from specialists who explain what the readings mean.',
    ],
    'bus-route': [
      'The people who ride the bus helped draw its new route',
      'A hospital cleaner, a student and parents on the school run showed planners what they were missing.',
    ],
    'ashcombe-choir': [
      'A village choir comes home to the hall that missed it',
      'It took a box of old sheet music and a returning music teacher to bring the Ashcombe Singers back together.',
    ],
    'night-market': [
      'How a parking lot became the neighbourhood’s Friday-night hangout',
      'Six food stalls made a point of keeping dinner affordable. The long tables made it easier to meet the people next door.',
    ],
    'amara-diallo': [
      'Unseeded teenager Amara Diallo gives Northgate a night to remember',
      'The 19-year-old served nine aces against the top seed, who never had a break point.',
    ],
    'supper-club': [
      'What neighbours bring to the table when everyone’s invited',
      'At a monthly community supper, volunteers make sure there’s enough food and no pressure to bring a dish.',
    ],
  },
  'the-new-york-times': {
    'bell-lane-clockmaker': [
      'After 42 Years, the Man Who Winds the Clock Is Letting Go',
      'Every Saturday, Arthur Penrose climbed 96 steps to keep St. Bride’s on time. Now the iron key is passing to someone else.',
    ],
    'water-watch': [
      'They Went to the River With Cameras and Notebooks',
      'A group of residents is learning what a reliable record of a waterway can reveal, and where it falls short.',
    ],
    'walk-in-clinic': [
      'What Happens When a Nurse Is the First Person You See?',
      'A walk-in clinic is sending patients to the right clinician sooner by starting the assessment as they arrive.',
    ],
    'last-train': [
      'Who Rides the Very Last Train Home?',
      'For the cooks, cleaners and performers in the last carriage, the day has only just ended.',
    ],
    'after-dark': [
      'One Night, the Laundromat Became a Gallery',
      'Along a late-night art trail, work by local artists turned familiar storefronts into places to stop and look.',
    ],
    'high-street': [
      'They Have Six Weeks to See if the Shop Can Work',
      'A vacant storefront is giving new merchants one thing a permanent lease rarely offers: a low-cost trial run.',
    ],
    music: [
      'An 80-Person Music Room That Chose to Stay Small',
      'In a converted warehouse, volunteers keep the tickets affordable and the musicians close enough to hear every note.',
    ],
    'thousand-trees': [
      'The Children Who Planted a Future Forest',
      'The students at Castle Street Primary set out to plant 1,000 trees. The final oak went in on Friday.',
    ],
    weekend: [
      'A Day Trip With No Itinerary and One Rule About the Bus',
      'Take a route you don’t know and give yourself time to get off wherever the view makes you curious.',
    ],
    'family-archive': [
      'What We Learn When We Ask About the People in Old Photos',
      'At a library scanning session, families keep both the pictures and the stories that make sense of them.',
    ],
  },
  'the-washington-post': {
    'bus-route': [
      'This town asked riders where they needed to go. It rewrote the bus route.',
      'The trial adds an early departure for hospital workers and a stop at the clinic. Passengers will help decide if it works.',
    ],
    'walk-in-clinic': [
      'A nurse at the front desk is speeding up care at a walk-in clinic',
      'Riverside’s approach starts with an assessment within minutes and directs each patient to the right provider.',
    ],
    'late-night-library': [
      'How savings on heat helped a library keep its lights on later',
      'A change to the building’s heating funds a pilot that gives students and shift workers somewhere free to go until 10 p.m.',
    ],
    'thousand-trees': [
      'A school’s plan for 1,000 trees started beside a ring road',
      'Families and parks staff helped pupils transform a verge that could become a woodland walk.',
    ],
    'water-watch': [
      'What residents can learn when they keep records on their local river',
      'Repeat photographs and notes on the weather help volunteers put unusual conditions in context before reporting them.',
    ],
    'bell-lane-clockmaker': [
      'For 42 years, he wound the church clock every Saturday',
      'Arthur Penrose, 81, is handing over a nine-inch iron key and a habit the neighborhood has come to rely on.',
    ],
    'corn-exchange-food-hall': [
      'A town is betting its old Corn Exchange can draw people back downtown',
      'A £3 million restoration will bring 12 independent kitchens, a bakery and a bar to a long-empty Victorian building.',
    ],
    sport: [
      'A club gave everyone playing time. Then more people came to watch.',
      'The team slipped in the standings, but a rule guaranteeing minutes gave former substitutes a reason to stick with the sport.',
    ],
    'borrow-a-bike': [
      'What it’s like to borrow a bike without downloading another app',
      'At a neighborhood bike library, the technology handles the booking. A shopkeeper hands over the key.',
    ],
    'audio-stories': [
      'A small newsroom tries giving readers another way into the news',
      'Reporters read three short stories aloud, with a transcript for anyone who would rather read.',
    ],
  },
  'the-boston-globe': {
    'ashcombe-choir': [
      'The sounds of a village choir return to Ashcombe',
      'Ellen Marsh found her mother’s marked-up music in the attic. Twenty years after the old chorus folded, its comeback concert has sold out.',
    ],
    'market-hall': [
      'The old market hall is opening again, one stall at a time',
      'Northgate starts with a grocer, a baker, a café and two makers. Short leases give the next round of vendors a way in.',
    ],
    'late-night-library': [
      'On weeknights, Northgate’s library will keep a light on until 10',
      'The town is trying a year of later hours for the students, families and shift workers who asked for them.',
    ],
    'rovers-derby-rout': [
      'Rovers put a tough loss behind them with four goals against Ashby',
      'Castleford rebounded from a stoppage-time defeat and restored its lead at the top of the table.',
    ],
    local: [
      'At this library, the loan might be a ladder',
      'The volunteer-run collection helps neighbors share things they seldom use, from camping gear to a disco ball.',
    ],
    'bus-route': [
      'A small change to the bus schedule can make a big difference',
      'An earlier trip gets cleaners to the hospital on time. A detour takes riders directly to the clinic.',
    ],
    culture: [
      'At the record shop, a recommendation still starts with hello',
      'Handwritten cards and the person behind the counter can get a customer from a favorite album to their next discovery.',
    ],
    'rooftop-garden': [
      'Above the shops, a roof becomes a garden for everyone',
      'Neighbors carried up soil and lightweight beds. The herbs are for sharing, and the tomatoes go to the community kitchen.',
    ],
    'thousand-trees': [
      'A week of digging leaves 1,000 young trees along the ring road',
      'Schoolchildren, their families and parks workers planted the beginnings of a woodland walk where there had been a bare verge.',
    ],
    'cafe-table': [
      'At one café table, there’s an open invitation to talk',
      'It took three days for the first customer to give it a try. Now the table has a loose schedule of regulars.',
    ],
  },
  politico: {
    'walk-in-clinic': [
      'The fight against clinic queues starts at the front desk',
      'Riverside is testing what happens when senior nurses decide where patients go before they join a queue.',
    ],
    'bus-route': [
      'Why the bus timetable turned into a debate about who gets served',
      'The operator and council put the trade-offs on paper. An early hospital run and a clinic detour are now part of the trial.',
    ],
    'thousand-trees': [
      'The school planting drive that got the parks team on board',
      'Pupils wanted 1,000 trees along the ring road. It took families, volunteers and council staff to get them in the ground.',
    ],
    'water-watch': [
      'River campaigners put the evidence first',
      'Residents are making their observations public, with dates and notes that spell out what the data can support.',
    ],
    'late-night-library': [
      'The heating savings behind a council’s late-night library bet',
      'Northgate’s communities committee approved a year of 10 p.m. weekday closing without finding a new funding source.',
    ],
    'high-street': [
      'A six-week lease becomes a test of downtown revival',
      'A landlord and business group are making one vacant unit easier for first-time retailers to try.',
    ],
    'contextual-advertising': [
      'Ad buyers are retreating from ID workarounds',
      'Publishers with specialist audiences stand to gain as buyers redirect spending. Measurement is still the sticking point.',
    ],
    'podcast-ad-prices': [
      'Video is helping podcast ads hold their ground',
      'A buyer survey finds stable rates and appetite for younger audiences, along with doubts about how those audiences are counted.',
    ],
    'northlight-strategy-chief': [
      'Northlight’s new hire wants strategy in the room where deals get done',
      'Marcus Ade joins from a rival network and wants planners working directly with sales teams.',
    ],
    'local-newsletter': [
      'A local newsletter puts council business in the morning inbox',
      'Its independent publisher pairs decisions from town hall with the roadworks and reader questions people need to know about.',
    ],
  },
  'the-wall-street-journal': {
    'corn-exchange-food-hall': [
      'A £3 Million Bet on Turning an Empty Landmark Into a Food Hall',
      'Northgate’s old Corn Exchange is set to reopen with 12 independent kitchens, giving a long-vacant building a new business model.',
    ],
    'podcast-ad-prices': [
      'Podcast Ad Rates Hold Steady as Audiences Watch More',
      'Video is bringing in younger audiences even as buyers press for a way to compare reach across platforms.',
    ],
    'high-street': [
      'The Six-Week Lease That Lets Retailers Test a Storefront',
      'A fixed rent and shared shelving give new merchants time to gauge demand before signing a longer deal.',
    ],
    'contextual-advertising': [
      'Marketers Are Paying More Attention to What People Read',
      'More buyers are placing ads by subject, though they still lack a common yardstick for judging the results.',
    ],
    'fernway-audio-budget': [
      'An Outdoor Brand Cut Its Social Budget in Half. It Bought Radio and Podcasts.',
      'Fernway says the shift is generating more sales and putting less of its marketing budget into one channel.',
    ],
    'arcadia-price-rise': [
      'What a £30 Price Increase Means for Arcadia Console Buyers',
      'The higher price goes into effect Dec. 1, leaving buyers to weigh the cost of waiting against the value of buying now.',
    ],
    'northlight-strategy-chief': [
      'Northlight’s New Strategy Chief Wants Planners Closer to Sales',
      'The media agency hired Marcus Ade from a rival network to bring account strategy and dealmaking into closer contact.',
    ],
    'market-hall': [
      'A Public Market Tries Shorter Leases to Fill Its Stalls',
      'Northgate is reopening in stages, letting would-be vendors try out a pitch before taking it on permanently.',
    ],
    'smart-plug-savings': [
      'Do Smart Plugs Pay for Themselves?',
      'A household test looked at whether putting idle electronics on a timer can save enough to justify the extra hardware.',
    ],
    'bus-route': [
      'The Bus Schedule That Starts With the Hospital’s Shift Change',
      'A trial timetable tests whether changes to departure times and stops make the service more useful to the people paying to ride it.',
    ],
  },
  'the-atlantic': {
    'last-train': [
      'The City Has Another Rush Hour',
      'The last train gathers people whose work made everyone else’s evening possible, just as their own night begins.',
    ],
    'family-archive': [
      'Your Family Photos Are Missing Something',
      'A scanner can save the faces. The harder part is asking someone to tell you who they were and why the photograph mattered.',
    ],
    'water-watch': [
      'What It Means to Pay Attention to a River',
      'Repeat visits teach volunteers to distinguish an odd-looking afternoon from a change that deserves a closer look.',
    ],
    'bell-lane-clockmaker': [
      'The Man Who Kept the Town’s Time',
      'Arthur Penrose made a Saturday ritual of winding a church clock. Forty-two years later, someone else will have to learn to listen to it.',
    ],
    culture: [
      'The Pleasure of Being Recommended a Record',
      'A shop counter offers something a feed can’t: a person willing to explain why the next three minutes are worth your time.',
    ],
    last: [
      'In Defense of Staying for One More Song',
      'A neighborhood disco that was supposed to end at nine makes a small case for pleasures you can’t put on a schedule.',
    ],
    'ashcombe-choir': [
      'What a Village Loses When It Stops Singing',
      'Twenty years after a choir folded, annotated sheet music gave a returning teacher a way to bring it back.',
    ],
    'quiet-phone': [
      'Maybe Your Phone Should Be a Little More Boring',
      'A weekend with fewer alerts exposed how few interruptions were useful and how easy the useful ones were to keep.',
    ],
    'thousand-trees': [
      'The Children Who Planted Something They Would Have to Wait For',
      'A school’s week of digging beside a ring road was an unusually literal exercise in thinking about the future.',
    ],
    music: [
      'How Big Does a Music Venue Need to Be?',
      'An 80-person room keeps ticket prices low and refuses to expand. Musicians and listeners have found reasons to come back.',
    ],
  },
  'new-york-magazine': {
    'after-dark': [
      'The Best Art on the Block Is in the Laundromat',
      'An after-hours trail puts portraits by the washers, ceramics by the flowers, and curious people in the street.',
    ],
    'night-market': [
      'Meet Me in the Parking Lot for Dumplings',
      'Six stalls, something affordable on every menu, and a communal table worth staying at after dinner.',
    ],
    'deckchairs-number-one': [
      'The Beach-Hut Band Has a No. 1',
      'The Deckchairs did ten summers on the pier before the song they recorded in a hut sent festival bookers calling.',
    ],
    'cinema-club': [
      'Come for the Movie, Stay for the Fight About It',
      'This monthly film club has one projector and a reliably opinionated audience.',
    ],
    'supper-club': [
      'The Best Potluck Dessert Came From the Supermarket',
      'At a neighborhood supper club, bringing a dish is optional and the good company takes care of itself.',
    ],
    music: [
      'The Smallest Room Is the Best Night Out',
      'In an 80-capacity warehouse, the tickets are affordable and there’s nowhere for a mediocre opening act to hide.',
    ],
    culture: [
      'Let the Record-Store Clerk Pick the Next Song',
      'You can tell them what you like. The handwritten recommendation may take you somewhere your listening history never would.',
    ],
    'corn-exchange-food-hall': [
      'The Victorian Food Hall Worth Looking Up In',
      'A dozen independent kitchens are coming to Northgate’s old Corn Exchange, along with a bakery, a bar, and the restored glass roof.',
    ],
    'quiet-phone': [
      'I Would Like My Phone to Need Less From Me',
      'A weekend experiment in keeping navigation and family texts while letting the midnight sale announcement go.',
    ],
    'cafe-table': [
      'Would You Sit at the Café’s ‘Happy to Chat’ Table?',
      'It took a retired bus driver with a newspaper to get things started. The coffee was never the problem.',
    ],
  },
  reuters: {
    'thousand-trees': [
      'Primary pupils plant 1,000 trees along ring road',
      'Pupils at Castle Street Primary completed the planting in a week with help from their families and council parks staff.',
    ],
    'water-watch': [
      'Volunteers publish observations to track river changes',
      'The community project records photographs and weather conditions at the same sites, leaving sampling to trained participants.',
    ],
    'walk-in-clinic': [
      'Walk-in clinic wait times fall after nurses take on triage',
      'Riverside Health Centre began assessing patients at arrival in September before directing them to the appropriate service.',
    ],
    'bus-route': [
      'Council and bus operator trial route serving local clinic',
      'The changes include an earlier departure for hospital workers, with passenger feedback collected in print and online.',
    ],
    'corn-exchange-food-hall': [
      'Northgate’s Corn Exchange to reopen after £3 million restoration',
      'The former Victorian exchange is due to open next spring with 12 independent kitchens, a bakery and a bar.',
    ],
    'arcadia-price-rise': [
      'Arcadia console maker to raise price by £30 on Dec. 1',
      'The company confirmed the increase, leaving buyers a window to purchase at the current price.',
    ],
    'amara-diallo': [
      'Wildcard Diallo beats top seed in Northgate second round',
      'The 19-year-old, ranked outside the top 200, won 6–3, 6–4 in 74 minutes and did not face a break point.',
    ],
    'late-night-library': [
      'Northgate approves year-long trial of later library hours',
      'The library will stay open until 10 p.m. on weekdays, using savings from a change to its heating system.',
    ],
    'podcast-ad-prices': [
      'Podcast ad rates steady as video audiences grow, survey finds',
      'Most buyers surveyed expect to maintain or increase podcast spending next year as some other digital ad rates weaken.',
    ],
    'first-frost': [
      'First autumn frost reaches Hollins Lane meadows two weeks late',
      'The frost settled in the early hours on low-lying ground, where a thin white layer was visible at daybreak.',
    ],
  },
  'the-sydney-morning-herald': {
    'borrow-a-bike': [
      'The bike library making it easier to get back on two wheels',
      'Book a bike online, collect a key from the local shop and head off. This neighbourhood scheme keeps sharing simple.',
    ],
    'water-watch': [
      'The residents keeping tabs on their river, one visit at a time',
      'A volunteer group logs photographs and weather at the same points to give residents a better record of what’s changing.',
    ],
    'bus-route': [
      'A new look at a familiar bus route starts with the first shift',
      'The council and operator have released a trial timetable that better serves the hospital and adds a stop at the clinic.',
    ],
    'thousand-trees': [
      'How a school turned a stretch of ring road into the start of a woodland',
      'Castle Street pupils and their families worked with council staff to plant 1,000 trees in a week.',
    ],
    'river-walk': [
      'The riverside walk hiding in plain sight behind the shops',
      'Volunteers have mapped the benches, level stretches and exits on a route that trades traffic for the sound of water.',
    ],
    local: [
      'Borrow a ladder, meet the neighbours',
      'At the library of things, sharing seldom-used tools saves money and gives the community a place to swap skills.',
    ],
    'walk-in-clinic': [
      'Why this walk-in clinic puts a nurse at the front desk',
      'Riverside Health Centre is cutting waits by working out from the start whether a patient needs a doctor, pharmacist or another provider.',
    ],
    culture: [
      'The joy of asking a record shop what to play next',
      'In one shop, a handwritten card and a chat across the counter are still enough to find a favourite you didn’t know you had.',
    ],
    'cafe-table': [
      'The simple invitation bringing café regulars together',
      'A “happy to chat” sign on the big table changed the morning routine for customers who used to come and go alone.',
    ],
    'late-night-library': [
      'Library to open late after students and shift workers make the case',
      'Northgate has approved a year-long trial of weekday opening until 10pm, with free Wi-Fi and study desks.',
    ],
  },
  'the-age': {
    'cinema-club': [
      'The film club where the big screen is only half the evening',
      'Once a month, a borrowed hall fills with people who are as keen to talk about a film as they are to watch it.',
    ],
    'ashcombe-choir': [
      'After two quiet decades, a village finds its singing voice again',
      'A daughter found her mother’s old music in the loft. Now the Ashcombe Singers have sold out their first concert back.',
    ],
    'bus-route': [
      'An early shift and a missed connection helped rewrite this bus timetable',
      'Listening to passengers showed the operator and council where a familiar route was failing to fit people’s lives.',
    ],
    'rovers-derby-rout': [
      'Rovers get back on track with a four-goal derby win',
      'Castleford shook off its first loss of the run by beating Ashby Town and restoring its lead at the top.',
    ],
    'corn-exchange-food-hall': [
      'Inside the Victorian landmark making a comeback as a food hall',
      'Northgate’s former Corn Exchange will house 12 kitchens beneath a restored glass roof after six years empty.',
    ],
    'after-dark': [
      'For one night, the local shops became an arts precinct',
      'The laundrette and florist joined galleries and artists’ studios on a trail you could follow with a paper map.',
    ],
    'water-watch': [
      'Why these volunteers keep returning to the same riverbank',
      'The group records changes at fixed points and works with specialists to turn notes and photos into a reliable local record.',
    ],
    'late-night-library': [
      'A library will stay open until 10pm. Who will use it?',
      'Students and people who work late helped make the case for a year-long trial at Northgate Central Library.',
    ],
    'away-day': [
      'The away supporters who would make the trip for a nil-all draw',
      'The bus leaves at nine, the service-station breakfast rarely improves, and the journey is the part everyone remembers.',
    ],
    'night-market': [
      'How a Friday-night food market found its feet in a car park',
      'A borrowed gazebo, six vendors and a shared commitment to keeping dinner affordable gave the neighbourhood somewhere to meet.',
    ],
  },
  'the-australian-financial-review': {
    'podcast-ad-prices': [
      'Video keeps podcast ad prices firm as digital rates soften',
      'Buyers see scope to maintain or lift spending, but want more consistent audience figures before committing more money.',
    ],
    'corn-exchange-food-hall': [
      'A £3m food hall conversion gives a vacant landmark a new use',
      'Northgate’s Corn Exchange is set to open with 12 independent kitchens, a bakery and a bar following its restoration.',
    ],
    'high-street': [
      'Six-week tenancies give small retailers a low-cost trial',
      'A fixed rent and shared fit-out let new operators measure demand before taking on a longer lease.',
    ],
    'northlight-strategy-chief': [
      'Northlight hires rival executive to bring strategy closer to sales',
      'Marcus Ade takes the chief strategy role with a plan for more direct collaboration between planners and commercial teams.',
    ],
    'fernway-audio-budget': [
      'Fernway halves social spend in shift to podcasts and radio',
      'The outdoor clothing business says audio is driving stronger sales after it redirected most of the money saved on social.',
    ],
    'contextual-advertising': [
      'Specialist publishers stand to gain as ad buyers rethink targeting',
      'Advertising next to relevant content is attracting more agency spend, even as measurement standards lag.',
    ],
    'market-hall': [
      'Short leases underpin Northgate market’s staged reopening',
      'The public market is starting with essential repairs and a handful of traders, with trial pitches for prospective tenants.',
    ],
    'small-brands': [
      'An independent bookseller trades reach for local foot traffic',
      'With a modest marketing budget, the shop is concentrating its campaign on customers who can walk through the door.',
    ],
    'smart-plug-savings': [
      'Can smart plugs cut household power bills?',
      'A home trial put devices that draw standby power on a schedule to see if the savings made the purchase worthwhile.',
    ],
    'arcadia-price-rise': [
      'Arcadia raises the price of its console by £30',
      'The increase takes effect on 1 December. Buyers still have time to decide whether to purchase at the current price.',
    ],
  },
  'brisbane-times': {
    'floodlit-fridays': [
      'Friday night footy brings families through the gates',
      'A later kick-off brought a new crowd to one grassroots club, including kids still wearing their school jumpers.',
    ],
    'bus-route': [
      'What commuters told council about the bus that comes too late',
      'A revised route will trial an earlier trip for hospital workers, while a detour gets passengers to the clinic.',
    ],
    'thousand-trees': [
      'Schoolkids plant 1,000 trees on a bare roadside verge',
      'Families and council parks staff helped Castle Street Primary get the last sapling in the ground by Friday.',
    ],
    'water-watch': [
      'The locals keeping a close eye on their river',
      'They head to the same spots and report what they see. Scientists help them understand what the changes might mean.',
    ],
    'walk-in-clinic': [
      'Patients get through this walk-in clinic faster with nurses at the desk',
      'The Riverside team has changed what happens when you arrive so people can go straight to the right provider.',
    ],
    sport: [
      'The Sunday footy club where every player gets a go',
      'The team traded a promotion push for a policy that gives everyone game time. More people are watching from the sidelines.',
    ],
    'late-night-library': [
      'Weeknight library opening to stretch to 10pm under council trial',
      'The one-year plan gives Northgate locals free study space, Wi-Fi and staff help well into the evening.',
    ],
    'wolves-derby-thriller': [
      'Late penalty puts Ashford Wolves on top after bruising derby',
      'Fly-half Tom Gallagher held his nerve with two minutes to play against Kingsbridge.',
    ],
    'night-market': [
      'Six food stalls bring Friday dinner to a quiet car park',
      'Affordable dishes and long shared tables have turned the weekly night market into a catch-up spot for locals.',
    ],
    'river-walk': [
      'The riverside path beyond the supermarket that locals are mapping',
      'A walking group is marking benches, flatter sections and ways back to the high street, with an eye on the water after rain.',
    ],
  },
  watoday: {
    'thursday-swimmers': [
      'The dawn swimmers who keep turning up through winter',
      'For 11 years, the Willow Steps regulars have started Thursdays with a cold river dip and a hot cuppa.',
    ],
    'thousand-trees': [
      'One school’s week of planting puts 1,000 trees on the ring road',
      'From parents to parks workers, the students had plenty of help turning a bare verge into a future woodland.',
    ],
    'water-watch': [
      'How locals are finding out what’s happening to their river',
      'From public paths, volunteers keep a photo record and note the weather so changes can be checked properly.',
    ],
    'bus-route': [
      'The timetable changes that could make the bus useful for early shifts',
      'A trial will bring forward a hospital service and add a stop that lets passengers reach the clinic directly.',
    ],
    'late-night-library': [
      'A free place to study after dark as local library trials later hours',
      'Northgate Central Library will stay open until 10pm on weeknights for a year, with Wi-Fi and staffed desks.',
    ],
    'amara-diallo': [
      'Wildcard teenager Diallo springs an upset at the Northgate Open',
      'Amara Diallo served nine aces and needed just 74 minutes to beat the top seed in straight sets.',
    ],
    'away-day': [
      'The supporters who spend all day on the road for an away game',
      'A 9am bus, a service-station breakfast and a nil-all draw still make for a day these fans wouldn’t miss.',
    ],
    'kit-room': [
      'A footy boot swap helps families get ready for the season',
      'Volunteers check the studs before making donated pairs available to young players who’ve outgrown theirs.',
    ],
    'supper-club': [
      'A community hall dinner where there’s room for one more',
      'A monthly supper invites everyone to eat, whether they can bring a dish or just pull up a chair.',
    ],
    'cafe-table': [
      'The sign giving morning coffee regulars a reason to say hello',
      'At one local café, the biggest table is for customers who fancy a chat. The invitation took a few days to catch on.',
    ],
  },
  'good-food': {
    'supper-club': [
      'The best thing on the menu is whatever the neighbours bring',
      'At this monthly potluck, big pots of rice and soup make room for family recipes and a supermarket pudding that steals the show.',
    ],
    'corn-exchange-food-hall': [
      'A Victorian market is getting 12 new kitchens and a bakery',
      'The old Corn Exchange is due to reopen next spring, with a market bar and independent traders under a restored glass roof.',
    ],
    'night-market': [
      'Friday dinner starts in the dumpling queue',
      'Six stalls turn an empty car park into a night market where there’s something under a fiver on every menu.',
    ],
    'rooftop-garden': [
      'Meet the gardeners growing tomatoes for the community kitchen',
      'The shared beds above the shops produce herbs for anyone to pick and tomatoes for the community kitchen.',
    ],
    'cafe-table': [
      'The café where the best seat is at the shared table',
      'Order your usual coffee and, if you’re up for a chat, take a chair under the handwritten sign.',
    ],
    life: [
      'Make a lunch date with the world outside your office',
      'One team put away the phones and took its lunch breaks outdoors for a week. Here’s what it took to make it a habit.',
    ],
    'baking-show-complaints': [
      'The underbaked tart that sent a baking-show favourite home',
      'More than 3,000 complaints followed Dev’s exit from Rise to the Occasion over one very unpopular pastry verdict.',
    ],
    'market-hall': [
      'A grocer, a baker and a café lead a market hall comeback',
      'Northgate is reopening its old market in stages, with shorter leases that let independent traders take a stall for a trial run.',
    ],
    weekend: [
      'Take the bus somewhere new and see what’s for lunch',
      'Skip the itinerary, leave an hour free and get off wherever a promising high street catches your eye.',
    ],
    'after-dark': [
      'An after-dinner art walk along the high street',
      'Pick up a paper map and take your time between shop windows, artists’ studios and an unexpectedly arty laundrette.',
    ],
  },
  traveller: {
    weekend: [
      'The no-booking day trip that starts at your nearest bus stop',
      'Pick a route you’ve never taken, keep an hour free and hop off wherever you’d like a closer look.',
    ],
    'river-walk': [
      'This easy riverside walk starts behind a supermarket',
      'Look for the footbridge, watch for the heron and use a volunteer-made map to find benches and exits back into town.',
    ],
    'after-dark': [
      'A different way to see the neighbourhood after dark',
      'Follow a paper map past galleries, shop windows and a print studio on a trail made for taking your time.',
    ],
    'night-market': [
      'The Friday night market worth making a detour for',
      'Follow the dumpling queue to six food stalls, long shared tables and affordable bites in an old car park.',
    ],
    'last-train': [
      'What you see of a city from its last train of the night',
      'The passengers include cooks, cleaners and a violinist. Their journey home shows a different side of the same city.',
    ],
    'first-frost': [
      'A dawn walk worth getting up for when the first frost hits',
      'The meadows below Hollins Lane turned white before sunrise, when the paths are quiet and the season feels newly changed.',
    ],
    'thursday-swimmers': [
      'An early start at Willow Steps with the Thursday swimmers',
      'The river is cold at dawn, but eleven years of weekly swims have given the regulars plenty of reasons to come back.',
    ],
    'borrow-a-bike': [
      'The bike library that makes an afternoon ride an easy detour',
      'Reserve online and pick up the key from a local shop, then spend the rest of the afternoon exploring on two wheels.',
    ],
    'bus-route': [
      'The small joys of seeing a town by local bus',
      'Follow a familiar route redrawn by the people who use it, from the early hospital shift to the roads around the school.',
    ],
    life: [
      'A lunchtime escape for days you can’t get away',
      'Take twenty minutes outdoors and see what there is to notice within walking distance of the office.',
    ],
  },
  'good-weekend': {
    'river-walk': [
      'The river path we’d been walking past for years',
      'Behind a supermarket, a track follows the water to an old mill site. A small group is making it easier for others to find.',
    ],
    'bell-lane-clockmaker': [
      'Arthur Penrose and the last winding of St Bride’s clock',
      'For 42 years, Saturday meant 96 steps and the weight of an iron key. At 81, the clockmaker is passing it on.',
    ],
    'ashcombe-choir': [
      'Her mother left the music behind. Ellen Marsh brought it back to life.',
      'Inside the loft were old scores marked in pencil. Twenty years after Ashcombe’s choir folded, they’re being sung again.',
    ],
    'thursday-swimmers': [
      'At half past seven, the Thursday swimmers go in',
      'The river at Willow Steps is bitterly cold. For Margaret Lowe and the regulars who join her at dawn, it’s the best part of the week.',
    ],
    music: [
      'The booker who didn’t want a bigger room',
      'The bands change, the £8 tickets don’t, and 80 people at a time get to hear the next act find its feet.',
    ],
    culture: [
      'The record shop clerk who listens before recommending a song',
      'At one counter, handwritten notes and three minutes with an unfamiliar record can turn a quick browse into something you remember.',
    ],
    'family-archive': [
      'What five old photographs can tell you about a family',
      'At a library scanning session, a microphone catches the memories a photograph alone can’t preserve.',
    ],
    local: [
      'A drill, a disco ball and the neighbours who share them',
      'The borrowing log at a small library of things has become a record of the relationships behind the loans.',
    ],
    'cafe-table': [
      'The retired bus driver who took a seat and said hello',
      'For two days, the café’s invitation to chat went unanswered. Then someone put down his newspaper and asked about a book.',
    ],
    last: [
      'Nobody was ready to go home from the neighbourhood disco',
      'The advertised finish was nine. By then the room had found other ideas for how to spend the evening.',
    ],
  },
  'sunday-life': {
    life: [
      'What I noticed when I started taking a proper lunch break',
      'A week of stepping outside, leaving the inbox alone and seeing where twenty minutes would take us changed the feel of the workday.',
    ],
    'rooftop-garden': [
      'How growing something together changed a forgotten rooftop',
      'The neighbours who carried up bags of soil now share the herbs and send the tomatoes to the community kitchen.',
    ],
    'quiet-phone': [
      'What if your phone could have a quieter weekend, too?',
      'Keep the things you rely on, like maps and family texts, and see how it feels to turn off the rest for two days.',
    ],
    'first-five-k': [
      'The best part of my first 5K was coming in last',
      'At this Saturday running group, a volunteer goes at your pace and the faster runners stick around to cheer you in.',
    ],
    'supper-club': [
      'The pleasure of hosting when everyone brings a little something',
      'At a monthly neighbourhood supper, a pot of soup and a pudding from the shops are both welcome contributions.',
    ],
    weekend: [
      'The Saturday I let a bus route decide what to do',
      'I left an hour unplanned and looked for somewhere I’d never thought to stop before.',
    ],
    'family-archive': [
      'The conversations waiting in a shoebox of old family photos',
      'Pick a few pictures and ask someone to talk you through them. Some of the best stories start just outside the frame.',
    ],
    'cafe-table': [
      'A little café sign changed the way I think about saying hello',
      'A table open to anyone who feels like a chat made ordinary mornings feel more neighbourly.',
    ],
    'after-dark': [
      'A night out for anyone who’d rather wander than make plans',
      'An evening art trail turns familiar shopfronts into places to linger and gives you a paper map to get started.',
    ],
    'river-walk': [
      'The after-work walk that helps me switch off',
      'You can still hear traffic at the start. Keep going and you’ll find a footbridge, a heron and somewhere to sit.',
    ],
  },
};
