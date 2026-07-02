export interface HighlightDetail {
  id: string
  destination_id: string
  name: string
  photos: string[]
  description: string
  tips: { title: string; body: string }[]
  nearby: { name: string; distance: string }[]
  best_time: string
  entry_fee: string
}

const localizePhotos = (highlight: HighlightDetail): HighlightDetail => ({
  ...highlight,
  photos: highlight.photos.map(photo => {
    const id = photo.match(/photo-[a-zA-Z0-9-]+/)?.[0]
    return id ? `/images/remote/${id}.jpg` : photo
  }),
})

export const highlightDetails: HighlightDetail[] = [
  // ── TOKYO ────────────────────────────────────────────────────
  {
    id: 'shibuya-crossing',
    destination_id: 'dest-tokyo',
    name: 'Shibuya Crossing at Night',
    photos: [
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1200',
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200',
      'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=1200',
    ],
    description: `Shibuya Crossing is one of the world's most iconic intersections — a choreographed chaos of thousands of pedestrians crossing simultaneously from every direction when the lights turn green. At night, the neon signs of Shibuya tower above in blazing colour while crowds surge beneath them. Standing in the middle of the crossing during peak hours (7–9pm) is a sensory experience unlike anything else on earth. It has been featured in countless films, music videos, and photographs — but nothing prepares you for the real thing.`,
    tips: [
      { title: 'Best viewpoint', body: 'Head to the Starbucks on the second floor of the Tsutaya building for an aerial view over coffee — arrive early to get a window seat.' },
      { title: 'Peak hours', body: 'The crossing is most dramatic on Friday and Saturday evenings between 7pm and 9pm. Avoid midday on weekdays if you want the full effect.' },
      { title: 'Photography', body: 'Use a wide-angle lens and shoot from the zebra crossing itself — not just from above. Long exposures create beautiful light trails.' },
    ],
    nearby: [
      { name: 'Shibuya 109 Shopping', distance: '1 min walk' },
      { name: 'Yoyogi Park', distance: '10 min walk' },
      { name: 'Harajuku Takeshita Street', distance: '12 min walk' },
    ],
    best_time: 'Friday & Saturday evenings, 7pm–10pm',
    entry_fee: 'Free',
  },
  {
    id: 'senso-ji',
    destination_id: 'dest-tokyo',
    name: 'Senso-ji Temple at Dawn',
    photos: [
      'https://images.unsplash.com/photo-1570521462033-3015e76e7432?w=1200',
      'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=1200',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200',
    ],
    description: `Senso-ji is Tokyo's oldest and most significant Buddhist temple, founded in 628 AD in the Asakusa district. The iconic Kaminarimon (Thunder Gate) with its enormous red lantern leads to Nakamise-dori, a covered shopping street selling traditional crafts and snacks that has existed for centuries. At dawn, before the crowds arrive, the temple complex takes on an otherworldly quality — incense smoke drifts through golden morning light, monks perform rituals, and the ancient pagoda pierces a pale sky.`,
    tips: [
      { title: 'Dawn visit', body: 'Arrive by 6am to experience the temple before tourists. The gate opens at 6am and early morning light is spectacular on the main hall.' },
      { title: 'Omikuji fortune', body: 'Try the omikuji (paper fortune) — shake the metal cylinder, draw a numbered stick, and collect your fortune from the matching drawer.' },
      { title: 'Nakamise shopping', body: 'The souvenir street is best visited on weekday mornings. Look for ningyo-yaki (small sweet cakes) and traditional tenugui cloth.' },
    ],
    nearby: [
      { name: 'Nakamise Shopping Street', distance: 'Inside complex' },
      { name: 'Sumida River & Skytree', distance: '10 min walk' },
      { name: 'Asakusa Culture Center', distance: '3 min walk' },
    ],
    best_time: 'Dawn (6–8am) or late evening after 7pm',
    entry_fee: 'Free (main precinct)',
  },
  {
    id: 'tsukiji-market',
    destination_id: 'dest-tokyo',
    name: 'Tsukiji Outer Market',
    photos: [
      'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=1200',
      'https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200',
      'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=1200',
    ],
    description: `While the famous inner wholesale fish market has moved to Toyosu, the Tsukiji Outer Market remains one of Tokyo's most vibrant food destinations. Over 400 stalls and small restaurants sell the freshest seafood, tamagoyaki (rolled omelette), pickles, cookware, and Japanese knives. The market has operated for nearly 80 years and the energy — vendors calling out, sizzle of grill pans, the sharp smell of the sea — is utterly unique. This is Tokyo at its most sensory and alive.`,
    tips: [
      { title: 'Arrive early', body: 'Come between 7–9am for the best selection and freshest produce. Many stalls begin to close by noon.' },
      { title: 'Must eat', body: 'Try fresh tamagoyaki (sweet egg omelette), tuna sashimi over rice, and fresh oysters — all available as street food.' },
      { title: 'Knife shopping', body: 'Tsukiji is one of the best places to buy authentic Japanese kitchen knives. Expect to pay ¥10,000–¥80,000 for quality pieces.' },
    ],
    nearby: [
      { name: 'Hamarikyu Gardens', distance: '10 min walk' },
      { name: 'Ginza shopping district', distance: '12 min walk' },
      { name: 'Toyosu Market (tuna auction)', distance: '15 min by metro' },
    ],
    best_time: 'Tuesday–Sunday, 7am–12pm (closed Wednesdays)',
    entry_fee: 'Free',
  },
  {
    id: 'teamlab',
    destination_id: 'dest-tokyo',
    name: 'TeamLab Digital Art',
    photos: [
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
      'https://images.unsplash.com/photo-1531685250784-7569952593d2?w=1200',
    ],
    description: `TeamLab Planets in Toyosu is one of the world's most immersive art experiences — a walk-through digital art museum where visitors wade through water reflecting infinite flowers, are surrounded by overpowering walls of light, and float through spaces where boundaries between art and viewer dissolve entirely. The collective teamLab creates what they call "borderless art" — installations that respond to your presence and movement. It is simultaneously futuristic and deeply meditative.`,
    tips: [
      { title: 'Book in advance', body: 'Tickets sell out weeks in advance — book online before your trip. Timed entry means no queuing inside.' },
      { title: 'Wear white', body: 'White or light-coloured clothing reflects the projections most dramatically and makes for incredible photos.' },
      { title: 'Remove shoes', body: 'You will be asked to remove shoes and socks at multiple points and may wade through shallow water. Come prepared.' },
    ],
    nearby: [
      { name: 'Toyosu Market', distance: '5 min walk' },
      { name: 'Odaiba entertainment island', distance: '10 min by Yurikamome line' },
      { name: 'teamLab Borderless (Azabudai Hills)', distance: '30 min by metro' },
    ],
    best_time: 'Weekday mornings for smaller crowds',
    entry_fee: '¥3,200 adults (book online)',
  },
  {
    id: 'golden-gai',
    destination_id: 'dest-tokyo',
    name: 'Shinjuku Golden Gai',
    photos: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200',
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200',
      'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=1200',
    ],
    description: `Golden Gai is a miraculous survival — six narrow alleyways packed with over 200 tiny bars, each seating between 5 and 15 people, that have somehow persisted through Tokyo's relentless modernisation. Each bar has its own personality: some are themed around jazz, manga, horror films, or sumo; others are simply a single proprietor and a handful of regulars. Visiting Golden Gai is less like going to a bar and more like stepping into the intimate, eccentric soul of Tokyo's night.`,
    tips: [
      { title: 'Cover charges', body: 'Most bars charge a ¥500–¥1,000 cover charge. This is normal — it pays for the experience of the space and the owner\'s company.' },
      { title: 'Go alone or in pairs', body: 'Groups of 4+ are often turned away. Golden Gai is designed for intimate conversation — come alone or with one friend.' },
      { title: 'Explore first', body: 'Walk all six alleys before choosing a bar. Read menus posted outside and pick one that resonates with your mood.' },
    ],
    nearby: [
      { name: 'Kabukicho entertainment district', distance: '3 min walk' },
      { name: 'Shinjuku Station', distance: '5 min walk' },
      { name: 'Omoide Yokocho (Memory Lane)', distance: '8 min walk' },
    ],
    best_time: 'Thursday–Saturday, 9pm–2am',
    entry_fee: '¥500–¥1,000 cover charge per bar',
  },
  {
    id: 'akihabara',
    destination_id: 'dest-tokyo',
    name: 'Akihabara Electronics District',
    photos: [
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1200',
      'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=1200',
      'https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200',
    ],
    description: `Akihabara — "Electric Town" — is Tokyo's shrine to technology, anime, manga, and gaming culture. Multi-story buildings overflow with electronics, retro video games, figurines, doujinshi, and maid cafes. The district transformed from a post-war black market for radio components into the global epicentre of otaku culture. Whether you're shopping for the latest tech, hunting rare anime merchandise, or simply absorbing the sensory overload of neon signs and costumed café staff, Akihabara is unlike anywhere else.`,
    tips: [
      { title: 'Retro gaming', body: 'Super Potato (5F, 1-11-2 Sotokanda) is the best retro game shop — multiple floors of Famicom, PC Engine, and rare imports.' },
      { title: 'Maid cafes', body: 'The maid cafe experience is uniquely Akihabara — staff in maid costumes serve food with theatrical performances. @home Cafe is the most famous.' },
      { title: 'Best deals', body: 'Check the used electronics floors of Yodobashi Camera and the backstreet shops off Chuo Dori for genuine bargains.' },
    ],
    nearby: [
      { name: 'Kanda Shrine', distance: '10 min walk' },
      { name: 'Ueno Park & Museums', distance: '15 min walk' },
      { name: 'Ochanomizu music shops', distance: '8 min walk' },
    ],
    best_time: 'Weekends, noon–8pm (many shops closed Tuesdays)',
    entry_fee: 'Free to explore',
  },

  // ── KYOTO ────────────────────────────────────────────────────
  {
    id: 'fushimi-inari',
    destination_id: 'dest-kyoto',
    name: 'Fushimi Inari Shrine',
    photos: [
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200',
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200',
      'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1200',
    ],
    description: `Fushimi Inari is one of Japan's most photographed and spiritually resonant places — a mountain covered by over 10,000 vermilion torii gates donated by businesses and individuals over centuries, forming tunnels of colour that wind for 4km up the forested mountainside. The shrine is dedicated to Inari, the Shinto deity of rice, sake, and foxes. Hundreds of stone fox statues stand as messengers throughout the complex. Walking the full trail to the summit takes 2–3 hours and passes through atmospheric sub-shrines and viewpoints over Kyoto.`,
    tips: [
      { title: 'Go at dawn', body: 'Arrive before 6am to experience the lower gates without crowds. The first light through the orange tunnels is extraordinary and almost unphotographable in its beauty.' },
      { title: 'Full hike', body: 'Most tourists only walk the first 20 minutes. Continue past Yotsutsuji junction (45 min up) for sudden solitude and a panoramic view of Kyoto.' },
      { title: 'Fox offerings', body: 'Leave an offering of abura-age (fried tofu) — the favourite food of Inari foxes — at one of the smaller shrines on the upper mountain.' },
    ],
    nearby: [
      { name: 'Tofuku-ji Zen Garden', distance: '15 min walk' },
      { name: 'Nishiki Market', distance: '20 min by train' },
      { name: 'Fushimi Sake District', distance: '10 min by train' },
    ],
    best_time: 'Dawn (5:30–7am) · Dusk on weekdays',
    entry_fee: 'Free (open 24 hours)',
  },
  {
    id: 'arashiyama-bamboo',
    destination_id: 'dest-kyoto',
    name: 'Arashiyama Bamboo Grove',
    photos: [
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200',
      'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=1200',
    ],
    description: `The Arashiyama Bamboo Grove is one of Japan's most ethereal natural experiences — a towering forest of bamboo that filters light into shifting green and gold as you walk the narrow path between the stalks. The sound of bamboo rustling in the wind has been designated one of Japan's "100 Soundscapes to Preserve." The grove is part of the broader Arashiyama district, a mountain-and-river landscape on Kyoto's western edge that also contains Tenryu-ji's UNESCO World Heritage garden, the Togetsukyo bridge, and the famous monkey park.`,
    tips: [
      { title: 'Arrive very early', body: 'The grove is extremely popular — arrive before 7am for a peaceful walk. By 9am it becomes a slow procession of visitors.' },
      { title: 'Beyond the main path', body: 'The main 200m path is always crowded. Walk beyond into the quieter bamboo areas on the Jojakko-ji temple side for genuine solitude.' },
      { title: 'Rickshaw ride', body: 'Hire a rickshaw (jinrikisha) from near Tenryu-ji gate for a 15-minute ride through the grove and surrounding streets — memorable and well-paced for photography.' },
    ],
    nearby: [
      { name: 'Tenryu-ji Garden (UNESCO)', distance: '2 min walk' },
      { name: 'Togetsukyo Bridge', distance: '8 min walk' },
      { name: 'Iwatayama Monkey Park', distance: '15 min walk' },
    ],
    best_time: 'Dawn, 6–8am · Or just before dusk',
    entry_fee: 'Free (Tenryu-ji garden ¥500)',
  },
  {
    id: 'gion-district',
    destination_id: 'dest-kyoto',
    name: 'Gion Geisha District',
    photos: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200',
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200',
    ],
    description: `Gion is Kyoto's most famous geisha district — a preserved neighbourhood of wooden machiya townhouses, ochaya (teahouses), stone-paved lanes, and paper lanterns that has changed little in 300 years. Geiko (Kyoto's term for geisha) and maiko (apprentice geisha) can sometimes be seen moving between appointments in the early evenings, dressed in elaborate kimono and white face paint. Hanamikoji-dori is the most photogenic street, lined with traditional restaurants and ochaya. Gion Matsuri, held every July, is one of Japan's three great festivals.`,
    tips: [
      { title: 'Geiko etiquette', body: 'If you see a geiko or maiko, do not block their path, reach for them, or demand photographs. Respectful observation from a distance is appropriate.' },
      { title: 'Evening walk', body: 'Walk Hanamikoji-dori between 6–8pm when the lanterns are lit and evening appointments begin. This is when you are most likely to see geiko.' },
      { title: 'Machiya dining', body: 'Several restored machiya now house exceptional restaurants. Book a kaiseki dinner inside a traditional townhouse for a complete Gion evening.' },
    ],
    nearby: [
      { name: 'Kenninji Temple (oldest in Kyoto)', distance: '5 min walk' },
      { name: 'Yasaka Shrine', distance: '5 min walk' },
      { name: 'Maruyama Park', distance: '8 min walk' },
    ],
    best_time: 'Evenings 6–9pm · July for Gion Matsuri festival',
    entry_fee: 'Free to explore',
  },
  {
    id: 'kinkakuji',
    destination_id: 'dest-kyoto',
    name: 'Kinkaku-ji Golden Pavilion',
    photos: [
      'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1200',
      'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=1200',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200',
    ],
    description: `Kinkaku-ji — the Temple of the Golden Pavilion — is perhaps Kyoto's single most recognisable sight: a three-storey Zen temple covered entirely in gold leaf, reflected in the still waters of Kyokochi (Mirror Pond) against a backdrop of sculpted pines and distant mountains. Built in 1397 as a retirement villa for shogun Ashikaga Yoshimitsu, it became a Zen Buddhist temple after his death. The current structure is a 1955 reconstruction after a deranged monk burned the original — an act immortalised in Mishima's novel of the same name.`,
    tips: [
      { title: 'Best reflection', body: 'The reflection is most perfect on calm mornings before 9am. Wind creates ripples that break the mirror effect — arrive early for glassy water.' },
      { title: 'Snow in winter', body: 'Kinkaku-ji in snow (usually January–February) is one of Japan\'s most breathtaking sights — the gold against white is surreal. Check forecasts.' },
      { title: 'Matcha at the garden', body: 'The small teahouse inside the garden grounds sells matcha and wagashi (sweets) with a direct view of the pavilion — worth the extra ¥500.' },
    ],
    nearby: [
      { name: 'Ryoan-ji Rock Garden', distance: '15 min walk' },
      { name: 'Ninna-ji Temple', distance: '20 min walk' },
      { name: 'Kitano Tenmangu Shrine', distance: '25 min walk' },
    ],
    best_time: 'Early morning (8–9am) · After snowfall in winter',
    entry_fee: '¥500 adults',
  },
  {
    id: 'philosophers-path',
    destination_id: 'dest-kyoto',
    name: "Philosopher's Path",
    photos: [
      'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=1200',
      'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1200',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200',
    ],
    description: `The Philosopher's Path (Tetsugaku-no-Michi) is a 2km stone canal-side walkway named after philosopher Nishida Kitaro, who reportedly meditated along this route daily. It is considered one of Japan's most beautiful walks, especially in late March when the canal is canopied by hundreds of cherry trees in full bloom, their petals falling like snow onto the dark water. The path connects Ginkaku-ji (Silver Pavilion) to Nanzen-ji through a quiet residential neighbourhood of small cafes, galleries, and temples.`,
    tips: [
      { title: 'Cherry blossom timing', body: 'The path peaks around late March to early April — usually a 3–5 day window. Check real-time sakura forecasts (sakuraforecast.jp) before your visit.' },
      { title: 'Walk south to north', body: 'Start from Nanzen-ji and walk north toward Ginkaku-ji. The canal narrows pleasingly and the crowds are lighter in the southern section.' },
      { title: 'Stops along the way', body: 'Visit Honen-in temple (quiet, moss garden, no crowds), and stop at any of the small cafes for matcha latte and sakura-mochi during blossom season.' },
    ],
    nearby: [
      { name: 'Ginkaku-ji Silver Pavilion', distance: '1 min from north end' },
      { name: 'Nanzen-ji Temple & Aqueduct', distance: '1 min from south end' },
      { name: 'Eikan-do Temple', distance: '5 min from path' },
    ],
    best_time: 'Late March–early April (sakura) · November (autumn leaves)',
    entry_fee: 'Free',
  },
  {
    id: 'tea-ceremony',
    destination_id: 'dest-kyoto',
    name: 'Tea Ceremony in a Machiya',
    photos: [
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200',
    ],
    description: `The Japanese tea ceremony (chado or sado) is a choreographed ritual of preparing and presenting matcha that encapsulates four principles: harmony (wa), respect (kei), purity (sei), and tranquillity (jaku). Practised in Kyoto since the 15th century, a ceremony conducted in a traditional machiya townhouse — with a moss garden visible through shoji screens, the sound of water in a stone basin, and the smell of tatami and incense — is a complete meditation. Each movement of the host has meaning; each gesture of the guest is a response. Time slows entirely.`,
    tips: [
      { title: 'Dress appropriately', body: 'You will be seated in seiza (kneeling) position on tatami. Avoid tight clothing. Some experiences offer kimono rental as an add-on — worth it.' },
      { title: 'The bitter taste', body: 'Authentic matcha in a tea ceremony is intentionally bitter and thick (koicha) — eat the wagashi sweet provided before drinking to balance the flavour.' },
      { title: 'Ask questions', body: 'Good hosts welcome questions about the ceremony, utensils, and history. Don\'t be shy — engagement enriches the experience for both parties.' },
    ],
    nearby: [
      { name: 'Nishiki Market (for matcha shopping)', distance: '15 min by taxi' },
      { name: 'Urasenke Tea School', distance: '10 min by taxi' },
      { name: 'Gion district', distance: '10 min walk (depending on machiya location)' },
    ],
    best_time: 'Any season — ceremonies run year-round',
    entry_fee: '¥2,000–¥6,000 depending on experience',
  },

  // ── OSAKA ────────────────────────────────────────────────────
  {
    id: 'dotonbori',
    destination_id: 'dest-osaka',
    name: 'Dotonbori Neon Canal District',
    photos: [
      'https://images.unsplash.com/photo-1589952283406-b53a7d1347e8?w=1600',
      'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=1200',
      'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=1200',
    ],
    description: `Dotonbori is Osaka's beating neon heart — a canal district lined with enormous illuminated signs, mechanical crabs and dragons, and an unbroken wall of restaurants and street food stalls that blazes with colour every night. The Glico Running Man sign, installed in 1935 (now in its sixth generation), is Osaka's most recognised symbol. The canal walkway (Dotonboribori) is perfect for evening strolls, while the surrounding streets pack in takoyaki stalls, ramen shops, okonomiyaki restaurants, and karaoke bars in a density found nowhere else in Japan.`,
    tips: [
      { title: 'Eat standing', body: "Dotonbori's best food is eaten standing at street stalls — takoyaki from Aizuya or Kukuru, freshly grilled skewers from kushikatsu bars, and giant taiyaki." },
      { title: 'Canal boat', body: 'Take the Tombori River Cruise (¥900) for a unique perspective of the illuminated facades from water level — especially beautiful after 8pm.' },
      { title: 'Ebisubashi Bridge', body: "Stand on Ebisubashi bridge at night for the classic Dotonbori photo — the Glico Man and surrounding neon reflected in the canal below." },
    ],
    nearby: [
      { name: 'Shinsaibashi Shopping', distance: '5 min walk' },
      { name: 'Namba Station', distance: '5 min walk' },
      { name: 'Hozenji Yokocho alley', distance: '3 min walk' },
    ],
    best_time: 'Evenings from 7pm — neon at full brightness',
    entry_fee: 'Free to explore',
  },
  {
    id: 'osaka-castle',
    destination_id: 'dest-osaka',
    name: 'Osaka Castle',
    photos: [
      'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=1200',
      'https://images.unsplash.com/photo-1589952283406-b53a7d1347e8?w=1600',
      'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=1200',
    ],
    description: `Osaka Castle is one of Japan's most recognisable landmarks — a magnificent white-and-green tenshu (main tower) rising above massive stone walls and a moat, surrounded by 600 cherry trees that make it one of the country's finest blossom-viewing spots. Built by Toyotomi Hideyoshi in 1583 as a symbol of his unification of Japan, the castle has been destroyed and rebuilt multiple times. The current ferro-concrete structure (1931, renovated 1997) houses a museum of Toyotomi history. The surrounding Nishinomaru Garden is the best vantage point.`,
    tips: [
      { title: 'Cherry blossom', body: 'Osaka Castle Park has over 4,000 cherry trees — come in late March for one of Japan\'s most atmospheric hanami (flower viewing) experiences.' },
      { title: 'Best view', body: 'The Nishinomaru Garden (¥200 entry) gives the best unobstructed view of the castle. Arrive in afternoon when the sun illuminates the white facade.' },
      { title: 'Museum', body: 'The museum inside the castle is genuinely excellent — detailed exhibits on the Warring States period and Toyotomi\'s rise to power, with good English signage.' },
    ],
    nearby: [
      { name: 'Osaka Museum of History', distance: '10 min walk' },
      { name: 'Tanimachi shopping street', distance: '8 min walk' },
      { name: 'Nakanoshima Park', distance: '15 min walk' },
    ],
    best_time: 'Late March–early April (cherry blossom) · Autumn for foliage',
    entry_fee: '¥600 castle tower · ¥200 Nishinomaru Garden',
  },
  {
    id: 'kuromon-market',
    destination_id: 'dest-osaka',
    name: 'Kuromon Ichiba Market',
    photos: [
      'https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?w=1200',
      'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=1200',
      'https://images.unsplash.com/photo-1589952283406-b53a7d1347e8?w=1600',
    ],
    description: `Kuromon Ichiba — "Osaka's Kitchen" — is a 580-metre covered market with over 170 stalls that has supplied the city's restaurants and households with fresh seafood, meat, produce, and prepared foods since 1902. The market is at its most alive in the mornings when fishmongers expertly break down whole tuna, vendors grill massive crab legs over open flames, and the smell of fresh seafood mingles with frying oil and miso soup. It is both a working market and a vibrant food destination.`,
    tips: [
      { title: 'Arrive hungry', body: 'Come on an empty stomach — most stalls sell fresh food to eat immediately. Plan to eat 5–7 small items across the length of the market.' },
      { title: 'Must try', body: "Giant oysters grilled with ponzu (¥200–400 each), fresh sea urchin on rice (uni-don), and toro (fatty tuna) sashimi cut to order." },
      { title: 'Morning timing', body: 'The best experience is between 8–10am when produce is freshest and chefs from local restaurants are shopping. Avoid after 1pm when stalls begin to close.' },
    ],
    nearby: [
      { name: 'Namba entertainment district', distance: '10 min walk' },
      { name: 'Sennichimae Doguyasuji (kitchenware)', distance: '5 min walk' },
      { name: 'Hozenji Yokocho', distance: '12 min walk' },
    ],
    best_time: 'Tuesday–Sunday, 8am–1pm',
    entry_fee: 'Free to enter',
  },

  // ── HOKKAIDO ─────────────────────────────────────────────────
  {
    id: 'niseko-ski',
    destination_id: 'dest-hokkaido',
    name: 'Niseko Ski Resort',
    photos: [
      'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=1600',
      'https://images.unsplash.com/photo-1549221987-25a490f65d34?w=1200',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200',
    ],
    description: `Niseko is considered by many professional skiers and snowboarders to be the finest powder snow destination in the world. Located on Hokkaido's western coast beneath the perfectly conical Mt Yotei, the Niseko United resort area receives an average of 15 metres of snowfall per season — a result of cold Siberian air picking up moisture over the Japan Sea before dumping as legendary champagne powder. The resort has four interconnected ski areas (Grand Hirafu, Hanazono, Niseko Village, Annupuri) with 60+ runs and unlimited off-piste terrain.`,
    tips: [
      { title: 'Powder days', body: 'Sign up for resort powder alerts and be at the lifts 30 minutes before opening on fresh snow days — the best lines are tracked out within 2 hours of opening.' },
      { title: 'Night skiing', body: 'Grand Hirafu offers night skiing until 8:30pm — riding under floodlights in falling snow with views of illuminated Mt Yotei is a singular experience.' },
      { title: 'Onsen after skiing', body: 'End each day at one of the area\'s rotenburo (outdoor hot springs) — soaking in 42°C water while snow falls around you in -10°C air is deeply restorative.' },
    ],
    nearby: [
      { name: 'Mt Yotei hiking (summer)', distance: '10 min from resort' },
      { name: 'Kutchan town (local izakayas)', distance: '15 min drive' },
      { name: 'Otaru canal city', distance: '60 min drive' },
    ],
    best_time: 'December–March for skiing · July–August for summer hiking',
    entry_fee: 'Lift pass ¥6,500–¥8,000/day',
  },
  {
    id: 'furano-lavender',
    destination_id: 'dest-hokkaido',
    name: 'Furano Lavender Fields',
    photos: [
      'https://images.unsplash.com/photo-1549221987-25a490f65d34?w=1200',
      'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=1600',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200',
    ],
    description: `Each July, the rolling hills around Furano in central Hokkaido transform into one of nature's most spectacular colour displays — vast striped fields of lavender, sunflowers, poppies, and canola in intense purples, yellows, and reds beneath a wide Hokkaido sky. Farm Tomita, established in 1903, is the most famous and largest, with multiple varieties of lavender that bloom in succession from mid-June through early August. The scent on a warm July morning, surrounded by purple as far as you can see, is overwhelming in the best possible way.`,
    tips: [
      { title: 'Peak bloom', body: 'True lavender peaks around July 15–25. Book accommodation months in advance as Furano fills completely during this window.' },
      { title: 'Farm Tomita', body: 'Arrive at Farm Tomita before 9am to beat coach tours. The "Flower Field" is the most photogenic — walk to the far end for photos without crowds.' },
      { title: 'Lavender ice cream', body: "Farm Tomita's lavender soft serve ice cream is legendary — a perfect balance of floral and sweet. Also try the lavender jam and fresh lavender honey." },
    ],
    nearby: [
      { name: 'Biei Blue Pond', distance: '30 min drive' },
      { name: 'Asahiyama Zoo', distance: '45 min drive' },
      { name: 'Daisetsuzan National Park', distance: '1 hour drive' },
    ],
    best_time: 'July 10–25 for peak lavender bloom',
    entry_fee: 'Free (Farm Tomita)',
  },

  // ── OKINAWA ──────────────────────────────────────────────────
  {
    id: 'kerama-islands',
    destination_id: 'dest-okinawa',
    name: 'Kerama Islands',
    photos: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1600',
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200',
      'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1200',
    ],
    description: `The Kerama Islands — a cluster of 20+ islands 40km west of Naha — contain some of the clearest water in the world, measured at over 40 metres of horizontal visibility. The coral reefs surrounding Zamami, Tokashiki, and Aka islands are UNESCO-recognised Keramablue — a specific shade of electric turquoise found virtually nowhere else on earth. The islands host extraordinary marine biodiversity: sea turtles nest on the beaches, manta rays cruise the channels, and humpback whales pass through between January and March.`,
    tips: [
      { title: 'Ferry options', body: 'Fast ferries (50 min, ¥3,140) and slow ferries (2 hours, ¥1,760) run from Naha Tomari Port to Zamami. Book in advance during peak season (July–August).' },
      { title: 'Sea turtle snorkeling', body: 'Nishibama Beach on Aka Island has resident sea turtles that feed on seagrass in the shallows — snorkeling here and encountering turtles at close range is almost guaranteed.' },
      { title: 'Whale watching', body: 'Between January and March, humpback whales pass through the Kerama Strait. Zamami village offers whale watching boats (¥6,000) with extremely high sighting rates.' },
    ],
    nearby: [
      { name: 'Naha Kokusai Street', distance: '40 min by ferry' },
      { name: 'Shurijo Castle', distance: '40 min by ferry then 20 min' },
      { name: 'Cape Zanpa lighthouse', distance: 'Accessible from main Okinawa island' },
    ],
    best_time: 'April–June (pre-typhoon, calm sea) · January–March (whale season)',
    entry_fee: 'Free (ferry costs apply)',
  },
  {
    id: 'shurijo-castle',
    destination_id: 'dest-okinawa',
    name: 'Shurijo Castle',
    photos: [
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1600',
      'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1200',
    ],
    description: `Shurijo Castle is the most important monument of the Ryukyu Kingdom — a UNESCO World Heritage Site that served as the palace of the Ryukyuan kings for nearly 500 years until 1879. Unlike any other Japanese castle, Shurijo reflects the unique hybrid culture of the Ryukyu Kingdom, which maintained extensive trade relationships with China, Japan, Korea, and Southeast Asia. The castle's distinctive red-lacquered architecture, Chinese-influenced rooflines, and elaborate ceremonial spaces reflect this cosmopolitan history. The main hall (Seiden) was destroyed in WWII and again by fire in 2019 — reconstruction is ongoing.`,
    tips: [
      { title: 'Reconstruction visit', body: 'The 2019 fire destroyed the main Seiden hall, but visiting during reconstruction (expected complete by 2026) offers a rare behind-the-scenes glimpse of traditional building techniques.' },
      { title: 'Changing of the guard', body: 'The Ouchibara ceremony (changing of the castle guard in traditional Ryukyuan costume) occurs at 11am and 2pm — theatrical and photogenic.' },
      { title: 'Surrounding park', body: 'The Shurijo Castle Park surrounding the castle contains beautiful traditional gardens, secondary palaces, and views over Naha that most visitors miss.' },
    ],
    nearby: [
      { name: 'Naha Kokusai Street', distance: '20 min by monorail' },
      { name: 'Tsuboya Pottery District', distance: '15 min by monorail' },
      { name: 'Okinawa Prefectural Museum', distance: '10 min by monorail' },
    ],
    best_time: 'Mornings (8:30–10am) before coach tours arrive',
    entry_fee: '¥400 adults',
  },
]

// Helper: get highlights for a specific destination
export function getHighlightsByDestination(destinationId: string): HighlightDetail[] {
  return highlightDetails.filter(h => h.destination_id === destinationId).map(localizePhotos)
}

// Helper: find a specific highlight by destination + name match
export function findHighlight(destinationId: string, name: string): HighlightDetail | undefined {
  const highlight = highlightDetails.find(
    h => h.destination_id === destinationId &&
         h.name.toLowerCase().includes(name.toLowerCase().split(' ')[0])
  )
  return highlight ? localizePhotos(highlight) : undefined
}
