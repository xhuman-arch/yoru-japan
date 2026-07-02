import type { Destination, Tour } from '@/types'

// Local image helper. The width argument remains for compatibility with the data below.
const u = (id: string, _w = 1400) => `/images/remote/${id}.jpg`

// ── DESTINATIONS ─────────────────────────────────────────────
export const destinations: Destination[] = [
  {
    id: 'dest-tokyo',
    slug: 'tokyo',
    name: 'Tokyo',
    name_ja: '東京',
    region: 'Kanto',
    short_description: 'Where neon never sleeps and tradition breathes between skyscrapers.',
    description: `Tokyo is the world's most electrifying metropolis — a city where ancient temples stand in the shadow of luminous towers, where silent gardens exist minutes from Shibuya's eternal crossing. A place of impossible contrasts: hyper-modern and deeply traditional, overwhelmingly vast yet strangely intimate. Tokyo doesn't just welcome visitors — it transforms them.`,
    cover_image: '/images/cities/tokyo-2026.webp',
    gallery: [
      u('photo-1542051841857-5f90071e7989'),   // Shibuya crossing night crowds
      u('photo-1478436127897-769e1b3f0f36'),   // Senso-ji lantern red gate
      u('photo-1513407030348-c983a97b98d8'),   // Shinjuku skyline dusk
      u('photo-1503899036084-c55cdd92da26'),   // Tokyo tower city lights
      u('photo-1490806843957-31f4c9a91c65'),   // Temple gate morning
    ],
    highlights: [
      'Shibuya Crossing at night',
      'Senso-ji Temple at dawn',
      'Tsukiji Outer Market',
      'TeamLab digital art installations',
      'Shinjuku Golden Gai',
      'Akihabara electronics district',
    ],
    best_season: 'March–May (Cherry Blossom) · October–November (Autumn Foliage)',
    avg_temp: '15°C annual average',
    language: 'Japanese / English',
    currency: 'JPY',
    timezone: 'JST (UTC+9)',
    is_featured: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'dest-kyoto',
    slug: 'kyoto',
    name: 'Kyoto',
    name_ja: '京都',
    region: 'Kansai',
    short_description: 'Thousand temples, bamboo forests, and a city that moves like a poem.',
    description: `Kyoto is Japan distilled — a city of 1,600 Buddhist temples, 400 Shinto shrines, and 17 UNESCO World Heritage Sites packed into a valley surrounded by forested mountains. Former imperial capital for over a millennium, Kyoto preserves a Japan that exists nowhere else: geisha gliding through gas-lit alleys, torii gates painting hillsides vermilion, moss gardens where time seems to stop entirely.`,
    cover_image: '/images/cities/kyoto-2026.webp',
    gallery: [
      u('photo-1528360983277-13d401cdc186'), // Fushimi Inari torii tunnel
      u('photo-1545569341-9eb8b30979d9'), // Arashiyama bamboo grove
      u('photo-1524413840807-0c3cb6fa808d'), // Kinkaku-ji golden pavilion
      u('photo-1480796927426-f609979314bd'), // Kyoto traditional street
      u('photo-1558862107-d49ef2a04d72'), // Gion lantern streets night
    ],
    highlights: [
      'Fushimi Inari Shrine torii trail',
      'Arashiyama Bamboo Grove',
      'Gion geisha district',
      'Kinkaku-ji Golden Pavilion',
      "Philosopher's Path in cherry season",
      'Tea ceremony in a machiya townhouse',
    ],
    best_season: 'March–April (Sakura) · November (Koyo foliage)',
    avg_temp: '16°C annual average',
    language: 'Japanese / English',
    currency: 'JPY',
    timezone: 'JST (UTC+9)',
    is_featured: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'dest-osaka',
    slug: 'osaka',
    name: 'Osaka',
    name_ja: '大阪',
    region: 'Kansai',
    short_description: "Japan's kitchen, its comedy stage, and its most open-hearted city.",
    description: `Osaka earns its nickname "the nation's kitchen" — nowhere in Japan do people eat with such passion and pride. But this city is more than takoyaki and okonomiyaki: it's a place of raw energy, merchant spirit, and irresistible warmth. Dotonbori blazes with neon at night, Osaka Castle anchors the city's proud history, and Universal Studios Japan attracts millions. Osaka moves faster, laughs louder, and eats better than anywhere else in Japan.`,
    cover_image: '/images/cities/osaka-2026.webp',
    gallery: [
      u('photo-1590559899731-a382839e5549'), // Osaka canal reflections
      u('photo-1492571350019-22de08371fd3'), // Osaka Castle stone walls
      u('photo-1569050467447-ce54b3bbc37d'), // Market fresh seafood
      u('photo-1474567296192-96b30afea53a'), // Osaka street retro neon
      u('photo-1504109586057-7a2ae83d1338'), // Japanese street food close
    ],
    highlights: [
      'Dotonbori neon canal district',
      'Osaka Castle and surrounding park',
      'Kuromon Ichiba Market',
      'Shinsekai retro entertainment area',
      'Street food in Namba',
    ],
    best_season: 'March–May · September–November',
    avg_temp: '17°C annual average',
    language: 'Japanese / English',
    currency: 'JPY',
    timezone: 'JST (UTC+9)',
    is_featured: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'dest-hokkaido',
    slug: 'hokkaido',
    name: 'Hokkaido',
    name_ja: '北海道',
    region: 'Hokkaido',
    short_description: "Japan's wild north — powder snow, vast wilderness, and lavender fields.",
    description: `Hokkaido is Japan on a different scale — vast, wild, and seasonally extreme. In winter, Niseko and Furano receive some of the world's finest powder snow. In summer, Furano's lavender fields paint the landscape in purple. Sapporo, the island's capital, hosts Japan's most famous snow festival and has an outstanding ramen and beer culture. This is Japan for those who crave space, silence, and extraordinary nature.`,
    cover_image: '/images/cities/hokkaido-2026.webp',
    gallery: [
      u('photo-1464822759023-fed622ff2c3b'), // Ski slope powder fresh snow
      u('photo-1468581264429-2548ef9eb732'), // Lavender field purple hills
      u('photo-1516912481808-3406841bd33c'), // Snow trees Japan winter forest
      u('photo-1583579337674-aaba812da1e8'), // Onsen hot spring steam outdoor
      u('photo-1462275646964-a0e3386b89fa'), // Colorful flower fields rolling
    ],
    highlights: [
      'Niseko world-class ski resort',
      'Furano lavender fields in July',
      'Sapporo Snow Festival (February)',
      'Shiretoko National Park UNESCO site',
      'Fresh seafood in Hakodate Morning Market',
    ],
    best_season: 'December–February (skiing) · June–August (flowers)',
    avg_temp: '8°C annual average',
    language: 'Japanese / English',
    currency: 'JPY',
    timezone: 'JST (UTC+9)',
    is_featured: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'dest-okinawa',
    slug: 'okinawa',
    name: 'Okinawa',
    name_ja: '沖縄',
    region: 'Ryukyu Islands',
    short_description: 'Turquoise waters, coral reefs, and a culture unlike any other in Japan.',
    description: `Okinawa exists in its own dimension. Japan's southernmost prefecture is an archipelago of 160 islands scattered across the East China Sea — subtropical, relaxed, and shaped by a Ryukyuan culture that remains distinct from mainland Japan. The water here is crystalline, the coral reefs extraordinary, the food unique (Okinawa has more centenarians per capita than anywhere on Earth), and the pace blissfully slow.`,
    cover_image: '/images/cities/okinawa-2026.webp',
    gallery: [
      u('photo-1507525428034-b723cf961d3e'), // Tropical white sand beach clear
      u('photo-1544551763-46a013bb70d5'), // Coral reef colorful fish
      u('photo-1559592413-7cec4d0cae2b'), // Snorkeling tropical water clear
      u('photo-1570872626485-d8ffea69f463'), // Japanese castle traditional
      u('photo-1490559934702-5a7777a3dc15'), // Japan landscape nature
    ],
    highlights: [
      'Kerama Islands crystal-clear waters',
      'Shurijo Castle Ryukyuan heritage',
      'Okinawa Churaumi Aquarium',
      'Traditional Awamori rice spirit tasting',
      'Snorkeling in Ishigaki coral reefs',
    ],
    best_season: 'April–June (pre-typhoon) · October–November',
    avg_temp: '23°C annual average',
    language: 'Japanese / English / Okinawan',
    currency: 'JPY',
    timezone: 'JST (UTC+9)',
    is_featured: false,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
]

// ── TOURS ─────────────────────────────────────────────────────
export const tours: Tour[] = [
  {
    id: 'tour-tokyo-neon',
    destination_id: 'dest-tokyo',
    title: 'Tokyo After Dark',
    slug: 'tokyo-after-dark',
    short_description: "Experience Tokyo's electric nightlife — from Shinjuku neon to hidden izakayas.",
    description: `This isn't a typical city tour. Tokyo After Dark is an immersive night experience crafted for those who want to see the city the way locals do after midnight. Your expert guide navigates you through Shinjuku's labyrinthine alleys, past the glowing facades of Kabukicho, into impossibly small izakayas where salarymen unwind, and up to rooftop bars with views that feel cinematic. Every stop is curated, every moment memorable.`,
    cover_image: '/images/tours/tokyo-after-dark.webp',
    gallery: [
      u('photo-1503899036084-c55cdd92da26'), // Tokyo tower city lights wide
      u('photo-1542051841857-5f90071e7989'), // Shibuya scramble crossing night
      u('photo-1513407030348-c983a97b98d8'), // Shinjuku neon signs street
      u('photo-1490806843957-31f4c9a91c65'), // Temple gate dramatic light
    ],
    duration_days: 1,
    duration_label: '3.5 hours',
    max_group_size: 8,
    difficulty: 'easy',
    category: 'city',
    price_per_person: 105,
    price_note: 'From, per person · food tastings included',
    original_price: 125,
    included: [
      'Expert English/Japanese bilingual guide',
      'Street food tastings at 4 stops',
      'Welcome sake at hidden bar',
      'Transport between venues',
      'Photo spots at signature locations',
    ],
    excluded: ['Hotel pickup/dropoff', 'Additional drinks', 'Personal shopping'],
    itinerary: [
      {
        day: 1,
        title: 'Into the Neon',
        description: 'An evening that begins at sundown and ends when Tokyo sleeps — which is never.',
        activities: [
          'Meet at Shinjuku Station East Exit at 18:00',
          'Golden Gai bar district exploration',
          'Kabukicho neon district walk',
          'Omoide Yokocho (Memory Lane) yakitori',
          'Shibuya Crossing at peak hour',
          'Rooftop bar with panoramic views',
        ],
        meals: ['dinner'],
      },
    ],
    highlights: [
      "Golden Gai's 200+ tiny bars",
      'Shibuya Crossing experience',
      'Hidden rooftop bar access',
      'Omoide Yokocho yakitori alley',
    ],
    meeting_point: 'Shinjuku Station East Exit, south side of the clock',
    is_featured: true,
    is_active: true,
    rating: 4.9,
    review_count: 312,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'tour-tokyo-culture',
    destination_id: 'dest-tokyo',
    title: 'Tokyo Temples & Traditional Arts',
    slug: 'tokyo-temples-traditional-arts',
    short_description: 'Senso-ji at dawn, a calligraphy workshop, and a private kaiseki lunch.',
    description: `Tokyo's ancient layer sits just beneath the neon surface — and this full-day cultural tour strips it back to reveal what lies beneath. Beginning at Senso-ji temple before the crowds arrive, you'll move through Yanaka (Tokyo's best-preserved Edo-era neighbourhood), a hands-on calligraphy workshop with a master artist, and a traditional kaiseki lunch served in a century-old machiya. The day ends at the Imperial Palace East Gardens as the evening light turns gold.`,
    cover_image: '/images/tours/tokyo-temples.webp',
    gallery: [
      u('photo-1570521462033-3015e76e7432'), // Asakusa shrine incense smoke
      u('photo-1490806843957-31f4c9a91c65'), // Temple gate traditional
      u('photo-1528360983277-13d401cdc186'), // Torii gate path spiritual
      u('photo-1553621042-f6e147245754'), // Japanese food elegant presentation
    ],
    duration_days: 1,
    duration_label: '8 hours',
    max_group_size: 8,
    difficulty: 'easy',
    category: 'cultural',
    price_per_person: 138,
    price_note: 'From, per person · full-day small-group tour',
    original_price: undefined,
    included: [
      'Expert cultural guide (full day)',
      'Calligraphy workshop with master artist',
      'Traditional kaiseki lunch',
      'All temple and garden entry fees',
      'Transport between sites',
    ],
    excluded: ['Breakfast', 'Dinner', 'Personal purchases'],
    itinerary: [
      {
        day: 1,
        title: 'Ancient Tokyo Unveiled',
        description: 'From the oldest temple to the most intimate neighbourhood — Tokyo before tourists wake.',
        activities: [
          "Senso-ji Temple at 6:30am — before the crowds",
          'Nakamise shopping street & local breakfast',
          'Yanaka Ginza retro shopping street',
          'Calligraphy workshop (90 minutes)',
          'Kaiseki lunch at century-old machiya',
          'Imperial Palace East Gardens at golden hour',
        ],
        meals: ['breakfast', 'lunch'],
      },
    ],
    highlights: [
      'Senso-ji at dawn — peaceful and uncrowded',
      'Private calligraphy lesson',
      'Yanaka — Edo-era Tokyo intact',
      'Kaiseki lunch with seasonal courses',
    ],
    meeting_point: 'Asakusa Station Exit 2, Kaminarimon Gate side',
    is_featured: true,
    is_active: true,
    rating: 4.8,
    review_count: 198,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'tour-kyoto-temples',
    destination_id: 'dest-kyoto',
    title: 'Ancient Kyoto: Temples & Tea',
    slug: 'ancient-kyoto-temples-tea',
    short_description: "5 days exploring Kyoto's most sacred spaces, with a private tea ceremony.",
    description: `Five days in Kyoto's most sacred and beautiful spaces, guided by a local expert who has spent two decades learning the city's hidden rhythms. You'll see the famous sites — Kinkaku-ji, Fushimi Inari, Arashiyama — but you'll also discover the lesser-known temples where silence is unbroken and the moss is centuries old. The package culminates in a private tea ceremony in a traditional machiya townhouse.`,
    cover_image: '/images/tours/kyoto-temples-tea.webp',
    gallery: [
      u('photo-1524413840807-0c3cb6fa808d'), // Kinkaku-ji golden pavilion reflection
      u('photo-1545569341-9eb8b30979d9'), // Arashiyama bamboo grove
      u('photo-1558862107-d49ef2a04d72'), // Gion lanterns evening cobblestone
      u('photo-1480796927426-f609979314bd'), // Kyoto traditional street scene
      u('photo-1493976040374-85c8e12f0c0e'), // Kyoto temple gate atmospheric
    ],
    duration_days: 5,
    duration_label: '5 days / 4 nights',
    max_group_size: 10,
    difficulty: 'easy',
    category: 'cultural',
    price_per_person: 1490,
    price_note: 'From, per person · twin-share accommodation',
    original_price: 1690,
    included: [
      '4 nights in boutique ryokan',
      'Daily breakfast (Japanese style)',
      'Private tea ceremony session',
      'Expert cultural guide all 5 days',
      'All temple entrance fees',
      'Maiko performance dinner (Day 3)',
      'Yukata rental for Gion walk',
    ],
    excluded: ['Flights to/from Kyoto', 'Lunch and dinner (except noted)', 'Personal purchases'],
    itinerary: [
      {
        day: 1, title: 'Arrival & Gion',
        description: 'Check in, unwind, then explore the lantern-lit streets of Gion at dusk.',
        activities: ['Ryokan check-in', 'Gion evening walk', 'Kaiseki dinner intro'],
        meals: ['dinner'], accommodation: 'Machiya Ryokan, Higashiyama',
      },
      {
        day: 2, title: 'Thousand Torii Gates',
        description: 'Fushimi Inari at sunrise before the crowds, then Tofuku-ji zen garden.',
        activities: ['Fushimi Inari dawn walk', 'Tofuku-ji garden', 'Nishiki Market lunch'],
        meals: ['breakfast'], accommodation: 'Machiya Ryokan, Higashiyama',
      },
      {
        day: 3, title: 'Golden & Silver Pavilions',
        description: "Kinkaku-ji and Ginkaku-ji with the Philosopher's Path between them.",
        activities: ["Kinkaku-ji", "Philosopher's Path walk", 'Ginkaku-ji', 'Maiko dinner'],
        meals: ['breakfast', 'dinner'], accommodation: 'Machiya Ryokan, Higashiyama',
      },
      {
        day: 4, title: 'Arashiyama & Bamboo',
        description: 'The bamboo grove, Tenryu-ji garden, and the Sagano scenic railway.',
        activities: ['Bamboo Grove', 'Tenryu-ji', 'Monkey Park', 'Sagano train'],
        meals: ['breakfast'], accommodation: 'Machiya Ryokan, Higashiyama',
      },
      {
        day: 5, title: 'Tea Ceremony & Departure',
        description: 'Private tea ceremony, then free morning before checkout.',
        activities: ['Private tea ceremony', 'Free morning', 'Checkout'],
        meals: ['breakfast'],
      },
    ],
    highlights: [
      'Fushimi Inari at sunrise — no crowds',
      'Private tea ceremony in machiya',
      'Maiko (apprentice geisha) dinner show',
      "Philosopher's Path in cherry season",
    ],
    meeting_point: 'Kyoto Station Central Gate',
    is_featured: true,
    is_active: true,
    rating: 4.8,
    review_count: 187,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'tour-kyoto-photography',
    destination_id: 'dest-kyoto',
    title: 'Kyoto Golden Hour Photography',
    slug: 'kyoto-golden-hour-photography',
    short_description: 'Shoot Kyoto at its most cinematic — dawn light, fog, and empty temples.',
    description: `Kyoto's most iconic locations exist in a state of perfection for only a few hours each day — the window before tourists arrive and after they leave. This 2-day photography workshop takes you to Fushimi Inari at 5:30am, Arashiyama in morning mist, and Gion's stone-paved alleys under lantern light. Your guide is a professional travel photographer who has shot Kyoto for National Geographic and Condé Nast.`,
    cover_image: '/images/tours/kyoto-photography.webp',
    gallery: [
      u('photo-1545569341-9eb8b30979d9'), // Bamboo grove morning light rays
      u('photo-1558862107-d49ef2a04d72'), // Gion cobblestone night lanterns
      u('photo-1528360983277-13d401cdc186'), // Fushimi torii morning empty
      u('photo-1480796927426-f609979314bd'), // Kyoto traditional architecture
    ],
    duration_days: 2,
    duration_label: '2 days',
    max_group_size: 6,
    difficulty: 'easy',
    category: 'photography',
    price_per_person: 420,
    price_note: 'From, per person · photography guide included',
    original_price: 490,
    included: [
      'Professional photographer guide (2 days)',
      'Post-processing review session',
      '1 night ryokan accommodation',
      'Breakfast both mornings',
      'All location entry fees',
      'Printed photo book (delivered after trip)',
    ],
    excluded: ['Camera equipment', 'Lunches & dinners', 'Personal purchases'],
    itinerary: [
      {
        day: 1, title: 'Dawn Temples & Torii',
        description: 'Fushimi Inari before sunrise, then Arashiyama in morning mist.',
        activities: ['Fushimi Inari at 5:30am', 'Torii tunnel compositions', 'Arashiyama bamboo in fog', 'Tenryu-ji garden reflections', 'Afternoon image review'],
        meals: ['breakfast'], accommodation: 'Arashiyama boutique ryokan',
      },
      {
        day: 2, title: 'Gion by Night & Day',
        description: 'The geisha district at lantern-light, then empty stone streets at dawn.',
        activities: ['Gion lantern-lit evening walk', 'Hanamikoji-dori golden hour', "Philosopher's Path at dawn", 'Kinkaku-ji golden reflection', 'Portfolio review'],
        meals: ['breakfast'],
      },
    ],
    highlights: [
      'Fushimi Inari before crowds at 5:30am',
      'Professional composition guidance',
      'Gion at lantern hour — empty cobblestones',
      'Printed photo book memento',
    ],
    meeting_point: 'Inari Station (JR Nara Line), main exit',
    is_featured: false,
    is_active: true,
    rating: 5.0,
    review_count: 74,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'tour-osaka-food',
    destination_id: 'dest-osaka',
    title: 'Osaka Culinary Deep Dive',
    slug: 'osaka-culinary-deep-dive',
    short_description: "Three days eating your way through Japan's greatest food city.",
    description: `Osaka invented street food culture in Japan. This 3-day culinary journey takes you behind the scenes of the city's greatest eating traditions — from Kuromon Market at 6am with a local chef, to a ramen lab where you craft your own bowl, to an izakaya crawl through Hozenji Yokocho. You will eat things you've never imagined and return home with techniques, recipes, and cravings that last forever.`,
    cover_image: '/images/tours/osaka-food.webp',
    gallery: [
      u('photo-1553621042-f6e147245754'), // Japanese food elegant sashimi
      u('photo-1504109586057-7a2ae83d1338'), // Street food Japanese grill
      u('photo-1589952283406-b53a7d1347e8'), // Dotonbori canal neon glico
      u('photo-1590559899731-a382839e5549'), // Osaka canal evening reflections
    ],
    duration_days: 3,
    duration_label: '3 days / 2 nights',
    max_group_size: 6,
    difficulty: 'easy',
    category: 'culinary',
    price_per_person: 620,
    price_note: 'From, per person · tastings and workshops included',
    original_price: undefined,
    included: [
      '2 nights in boutique hotel, Namba',
      'All food tastings (15+ dishes)',
      'Cooking class with Osaka chef',
      'Kuromon Market early access tour',
      'Izakaya evening with guide',
      'Ramen crafting workshop',
    ],
    excluded: ['Flights', 'Additional meals not listed', 'Drinks beyond tasting portions'],
    itinerary: [
      {
        day: 1, title: 'Street Food Safari',
        description: "Dotonbori to Shinsekai — the two poles of Osaka's street food universe.",
        activities: ['Dotonbori takoyaki tour', 'Kuromon Market visit', 'Shinsekai kushikatsu'],
        meals: ['lunch', 'dinner'], accommodation: 'Namba boutique hotel',
      },
      {
        day: 2, title: "Chef's Kitchen",
        description: 'A full-day cooking class followed by a neighborhood izakaya crawl.',
        activities: ['Morning market with chef', 'Cooking class (3 dishes)', 'Izakaya crawl'],
        meals: ['breakfast', 'lunch', 'dinner'], accommodation: 'Namba boutique hotel',
      },
      {
        day: 3, title: 'Ramen & Departure',
        description: 'Ramen crafting workshop, then free time before checkout.',
        activities: ['Ramen workshop', 'Free exploration', 'Checkout'],
        meals: ['breakfast', 'lunch'],
      },
    ],
    highlights: [
      'Cooking class with professional Osaka chef',
      'Kuromon Ichiba Market at dawn',
      'Ramen crafting from scratch',
      'Izakaya crawl through Hozenji Yokocho',
    ],
    meeting_point: 'Namba Station Exit 14',
    is_featured: true,
    is_active: true,
    rating: 4.9,
    review_count: 143,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'tour-osaka-castle',
    destination_id: 'dest-osaka',
    title: 'Osaka Castle & Samurai History',
    slug: 'osaka-castle-samurai-history',
    short_description: "A full day inside Osaka's feudal history — castle, armour, and sword arts.",
    description: `Osaka Castle was built in 1583 as a symbol of Japan's unification — and walking its grounds still carries that weight. This full-day tour takes you deep into the castle complex, the museum of the Warring States period, and an exclusive iaido (sword-drawing) demonstration with a licensed practitioner. Afternoon takes you to Osaka's samurai district, Tanimachi, for traditional crafts and a handcrafted bento lunch prepared with Edo-era recipes.`,
    cover_image: '/images/tours/osaka-castle.webp',
    gallery: [
      u('photo-1474567296192-96b30afea53a'), // Castle tower against sky
      u('photo-1590559899731-a382839e5549'), // Osaka park cherry blossom
      u('photo-1553621042-f6e147245754'), // Traditional Japanese food bento
      u('photo-1569050467447-ce54b3bbc37d'), // Japanese market traditional
    ],
    duration_days: 1,
    duration_label: '6 hours',
    max_group_size: 10,
    difficulty: 'easy',
    category: 'cultural',
    price_per_person: 110,
    price_note: 'From, per person · admission included',
    original_price: undefined,
    included: [
      'Expert historical guide (full day)',
      'Castle tower entrance',
      'Iaido sword demonstration',
      'Traditional bento lunch',
      'Nishinomaru Garden entry',
    ],
    excluded: ['Transport to castle', 'Personal souvenirs', 'Dinner'],
    itinerary: [
      {
        day: 1, title: 'Castle, Sword & History',
        description: "From the stone ramparts to the sword hall — Osaka's feudal past in one extraordinary day.",
        activities: [
          'Osaka Castle grounds and stone wall walk',
          'Castle tower museum — 7 floors of history',
          'Nishinomaru Garden panoramic view',
          'Private iaido sword demonstration',
          'Traditional bento lunch (Edo-era recipes)',
          'Tanimachi antique and craft district',
        ],
        meals: ['lunch'],
      },
    ],
    highlights: [
      'Castle museum with English audio guide',
      'Live iaido sword-drawing demonstration',
      'Nishinomaru Garden panoramic view',
      'Handcrafted Edo-era bento lunch',
    ],
    meeting_point: 'Tanimachi 4-chome Station Exit 1-B',
    is_featured: false,
    is_active: true,
    rating: 4.7,
    review_count: 112,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'tour-hokkaido-powder',
    destination_id: 'dest-hokkaido',
    title: 'Hokkaido Powder & Onsen',
    slug: 'hokkaido-powder-onsen',
    short_description: '7 days of world-class skiing, natural hot springs, and snow-blanketed silence.',
    description: `Niseko receives an average of 15 meters of snow per season. For powder skiers and snowboarders, it's a pilgrimage site. This 7-day package combines the world's finest champagne powder with Hokkaido's legendary onsen culture — imagine soaking in open-air hot springs while snow falls silently around you. Days on the mountain, evenings in the water, nights in a ryokan. This is winter in its most perfect form.`,
    cover_image: '/images/tours/hokkaido-powder-onsen.webp',
    gallery: [
      u('photo-1486325212027-8081e485255e'), // Snow mountain landscape dramatic
      u('photo-1583579337674-aaba812da1e8'), // Outdoor onsen hot spring steam
      u('photo-1516912481808-3406841bd33c'), // Snow trees Japan winter forest
      u('photo-1462275646964-a0e3386b89fa'), // Snowy mountain scenery wide
    ],
    duration_days: 7,
    duration_label: '7 days / 6 nights',
    max_group_size: 12,
    difficulty: 'moderate',
    category: 'adventure',
    price_per_person: 2890,
    price_note: 'From, per person · twin-share, lift passes included',
    original_price: 3190,
    included: [
      '6 nights in Niseko ryokan',
      '5-day ski lift pass',
      'Ski/snowboard equipment rental',
      '2 guided powder ski lessons',
      'Daily onsen access',
      'Daily breakfast and dinner',
      'Airport transfers',
    ],
    excluded: ['Flights to Sapporo', 'Lunch on mountain', 'Personal gear', 'Travel insurance'],
    itinerary: [
      {
        day: 1, title: 'Arrival & First Onsen',
        description: 'Transfer from New Chitose Airport to Niseko, check in, first rotenburo.',
        activities: ['Airport pickup', 'Niseko ryokan check-in', 'Equipment fitting', 'Evening rotenburo'],
        meals: ['dinner'], accommodation: 'Niseko Grand Ryokan',
      },
      {
        day: 2, title: 'First Powder Day',
        description: 'Orientation run and your first taste of Niseko champagne powder.',
        activities: ['Guided mountain orientation', 'Beginner powder lesson', 'Afternoon free skiing', 'Onsen & kaiseki dinner'],
        meals: ['breakfast', 'dinner'], accommodation: 'Niseko Grand Ryokan',
      },
      {
        day: 3, title: 'Advanced Terrain',
        description: "Off-piste exploration with your guide — the runs that never get tracked out.",
        activities: ['Guided backcountry intro', 'Off-piste powder runs', 'Mt Yotei panoramic lunch stop', 'Night skiing'],
        meals: ['breakfast', 'dinner'], accommodation: 'Niseko Grand Ryokan',
      },
      {
        day: 4, title: 'Free Ski Day',
        description: 'No guide, no schedule. The whole mountain is yours.',
        activities: ['Free skiing all four resorts', 'Kutchan town afternoon', 'Izakaya dinner in village'],
        meals: ['breakfast', 'dinner'], accommodation: 'Niseko Grand Ryokan',
      },
      {
        day: 5, title: 'Powder Masterclass',
        description: 'Second lesson day — technique refinement and deep powder secrets.',
        activities: ['Advanced powder technique lesson', 'Tree skiing introduction', 'Jump and feature session'],
        meals: ['breakfast', 'dinner'], accommodation: 'Niseko Grand Ryokan',
      },
      {
        day: 6, title: 'Final Runs & Sapporo',
        description: 'Morning skiing, then transfer to Sapporo for the final night.',
        activities: ['Morning free skiing', 'Transfer to Sapporo', 'Sapporo ramen dinner', 'Susukino night walk'],
        meals: ['breakfast', 'dinner'], accommodation: 'Sapporo boutique hotel',
      },
      {
        day: 7, title: 'Sapporo & Departure',
        description: 'Morning at leisure in Sapporo before your flight.',
        activities: ['Sapporo morning market', 'Hokkaido Museum (optional)', 'Airport transfer'],
        meals: ['breakfast'],
      },
    ],
    highlights: [
      '15m annual snowfall — best powder in the world',
      'Open-air onsen in snowfall',
      'Hokkaido seafood kaiseki dinners',
      'Night skiing under floodlit slopes',
    ],
    meeting_point: 'New Chitose Airport (CTS), Arrivals Hall',
    is_featured: true,
    is_active: true,
    rating: 4.7,
    review_count: 89,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'tour-hokkaido-lavender',
    destination_id: 'dest-hokkaido',
    title: 'Hokkaido Lavender & Flower Season',
    slug: 'hokkaido-lavender-flower-season',
    short_description: 'Three days through Furano and Biei when the fields turn purple and gold.',
    description: `For two weeks each July, the hills of central Hokkaido transform into something that doesn't look entirely real — rolling farmland striped with lavender, sunflowers, poppies, and canola in colours so saturated they appear painted. This 3-day tour covers Farm Tomita, the surreal blue pond of Biei, and the patchwork hill roads that snake between fields and forests.`,
    cover_image: '/images/tours/hokkaido-lavender.webp',
    gallery: [
      u('photo-1462275646964-a0e3386b89fa'), // Colorful flower fields landscape
      u('photo-1486325212027-8081e485255e'), // Hokkaido rolling landscape wide
      u('photo-1516912481808-3406841bd33c'), // Hokkaido green hills forest
      u('photo-1553621042-f6e147245754'), // Hokkaido fresh dairy food
    ],
    duration_days: 3,
    duration_label: '3 days / 2 nights',
    max_group_size: 8,
    difficulty: 'easy',
    category: 'nature',
    price_per_person: 590,
    price_note: 'From, per person · seasonal departures',
    original_price: undefined,
    included: [
      '2 nights in Furano country inn',
      'Private vehicle and driver',
      'All farm entry fees',
      'Daily breakfast',
      'Lavender soft serve tasting',
      'Biei Blue Pond visit',
    ],
    excluded: ['Flights to Sapporo', 'Lunches and dinners', 'Personal shopping'],
    itinerary: [
      {
        day: 1, title: 'Into the Lavender',
        description: 'Farm Tomita at golden hour — the light through the purple rows is extraordinary.',
        activities: ['Sapporo to Furano by private vehicle', 'Farm Tomita at golden hour', 'Lavender fields walk', 'Country inn check-in & dinner'],
        meals: ['breakfast', 'dinner'], accommodation: 'Furano Country Inn',
      },
      {
        day: 2, title: 'Biei Patchwork Hills',
        description: "Biei's colour-block farms and the impossible blue pond.",
        activities: ['Biei Blue Pond at sunrise', 'Patchwork Road scenic drive', 'Panorama Road flower fields', 'Farm Tomita shopping'],
        meals: ['breakfast'], accommodation: 'Furano Country Inn',
      },
      {
        day: 3, title: 'Final Fields & Return',
        description: 'Morning in Furano, then back to Sapporo via scenic mountain road.',
        activities: ['Early morning lavender walk', 'Local Furano market', 'Ningle Terrace forest crafts', 'Return to Sapporo'],
        meals: ['breakfast'],
      },
    ],
    highlights: [
      'Farm Tomita at golden hour',
      'Biei Blue Pond — genuinely surreal colour',
      'Private vehicle — stop whenever you want',
      'Fresh Hokkaido dairy throughout',
    ],
    meeting_point: 'JR Sapporo Station South Exit',
    is_featured: false,
    is_active: true,
    rating: 4.8,
    review_count: 61,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'tour-okinawa-marine',
    destination_id: 'dest-okinawa',
    title: 'Okinawa Kerama Marine Experience',
    slug: 'okinawa-kerama-marine-experience',
    short_description: 'Snorkel with sea turtles, dive the Kerama reefs, and kayak crystal lagoons.',
    description: `The Kerama Islands sit 40km west of Naha in water so clear it has been designated its own colour — Keramablue. This 4-day marine experience takes you snorkelling with resident sea turtles, diving the coral walls of Zamami, kayaking through mangrove rivers, and watching humpback whales breach in the Kerama Strait (January–March). Every day begins and ends in water.`,
    cover_image: '/images/tours/okinawa-kerama.webp',
    gallery: [
      u('photo-1544551763-46a013bb70d5'), // Coral reef colorful underwater
      u('photo-1559592413-7cec4d0cae2b'), // Snorkeling tropical clear water
      u('photo-1507525428034-b723cf961d3e'), // Tropical white sand beach
      u('photo-1490559934702-5a7777a3dc15'), // Japan tropical island landscape
    ],
    duration_days: 4,
    duration_label: '4 days / 3 nights',
    max_group_size: 8,
    difficulty: 'easy',
    category: 'nature',
    price_per_person: 760,
    price_note: 'From, per person · marine equipment included',
    original_price: 890,
    included: [
      '3 nights on Zamami Island (guesthouse)',
      'All snorkelling equipment',
      'Marine biologist guide (4 days)',
      'Ferry from Naha Tomari Port',
      'Daily breakfast',
      'Kayak rental (1 day)',
      'Underwater photography session',
    ],
    excluded: ['Flights to Naha', 'Scuba diving certification (if needed)', 'Lunch & dinner'],
    itinerary: [
      {
        day: 1, title: 'Ferry & First Snorkel',
        description: 'Morning ferry to Zamami, then an afternoon introduction to Keramablue water.',
        activities: ['Fast ferry from Naha (50 min)', 'Zamami guesthouse check-in', 'Afternoon snorkel at Furuzamami Beach', 'Marine biologist briefing'],
        meals: ['breakfast'], accommodation: 'Zamami Island Guesthouse',
      },
      {
        day: 2, title: 'Sea Turtle Day',
        description: 'Aka Island — the best place in Japan to snorkel with wild sea turtles.',
        activities: ['Boat to Aka Island', 'Nishibama Beach sea turtle snorkel (2 hours)', 'Coral wall drift snorkel', 'Sunset from Aka Island viewpoint'],
        meals: ['breakfast'], accommodation: 'Zamami Island Guesthouse',
      },
      {
        day: 3, title: 'Kayak & Mangroves',
        description: 'Sea kayaking through the Kerama channels and mangrove estuary.',
        activities: ['Kerama channel kayaking', 'Mangrove river exploration', 'Underwater photography session', 'Evening reef snorkel'],
        meals: ['breakfast'], accommodation: 'Zamami Island Guesthouse',
      },
      {
        day: 4, title: 'Final Dive & Return',
        description: 'One last snorkel at the best site, then afternoon ferry back to Naha.',
        activities: ['Morning signature reef snorkel', 'Zamami village walk', 'Afternoon ferry to Naha'],
        meals: ['breakfast'],
      },
    ],
    highlights: [
      'Sea turtles at Nishibama Beach — almost guaranteed',
      'Keramablue water — 40m+ visibility',
      'Marine biologist guide throughout',
      'Underwater photography session',
    ],
    meeting_point: 'Naha Tomari Port, Terminal 2, Ferry Check-in Desk',
    is_featured: true,
    is_active: true,
    rating: 4.9,
    review_count: 97,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'tour-okinawa-culture',
    destination_id: 'dest-okinawa',
    title: 'Okinawa Ryukyu Kingdom & Craft',
    slug: 'okinawa-ryukyu-kingdom-craft',
    short_description: 'Shurijo Castle, traditional Ryukyuan dance, and bingata textile dyeing.',
    description: `Okinawa was its own kingdom for 450 years — the Ryukyu Kingdom — with a distinct culture, language, cuisine, and craft tradition. This 2-day cultural deep-dive takes you inside Shurijo Castle (the Ryukyuan royal palace), a private performance of traditional Ryukyuan dance in full costume, a bingata textile dyeing workshop using a 500-year-old technique, and the island's best traditional Okinawan meal.`,
    cover_image: '/images/tours/okinawa-ryukyu.webp',
    gallery: [
      u('photo-1490559934702-5a7777a3dc15'), // Japan tropical landscape scenic
      u('photo-1505118380757-91f5f5632de0'), // Okinawa ocean turquoise
      u('photo-1544551763-46a013bb70d5'), // Tropical reef colorful
      u('photo-1507525428034-b723cf961d3e'), // Okinawa beach white sand
    ],
    duration_days: 2,
    duration_label: '2 days / 1 night',
    max_group_size: 8,
    difficulty: 'easy',
    category: 'cultural',
    price_per_person: 330,
    price_note: 'From, per person · admissions and craft session included',
    original_price: undefined,
    included: [
      '1 night in Naha boutique hotel',
      'Shurijo Castle entry & guided tour',
      'Private Ryukyuan dance performance',
      'Bingata dyeing workshop (keep your work)',
      'Traditional Okinawan dinner',
      'Expert cultural guide (2 days)',
    ],
    excluded: ['Flights to Naha', 'Lunch day 1', 'Personal shopping'],
    itinerary: [
      {
        day: 1, title: 'Kingdom & Castle',
        description: 'Shurijo Castle, its gardens, and a private performance of Ryukyuan court dance.',
        activities: ['Shurijo Castle guided tour', 'Enkakuji Temple ruins', 'Private Ryukyuan dance performance', 'Traditional Okinawan dinner'],
        meals: ['dinner'], accommodation: 'Naha boutique hotel',
      },
      {
        day: 2, title: 'Craft & Colour',
        description: 'Bingata textile dyeing — a technique older than the Ryukyu Kingdom itself.',
        activities: ['Tsuboya Pottery District walk', 'Bingata workshop (2 hours)', 'Kokusai Street market', 'Makishi Public Market for lunch'],
        meals: ['breakfast', 'lunch'],
      },
    ],
    highlights: [
      'Shurijo Castle — UNESCO Ryukyuan heritage',
      'Private traditional dance performance',
      'Bingata dyeing — 500-year-old technique',
      'Traditional Okinawan multi-course dinner',
    ],
    meeting_point: 'Shuri Station (Okinawa Monorail), main exit',
    is_featured: false,
    is_active: true,
    rating: 4.8,
    review_count: 53,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
]

// ── TESTIMONIALS ──────────────────────────────────────────────
export const testimonials = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: '/images/remote/avatar-47.jpg',
    nationality: '🇺🇸 New York, USA',
    tour: 'Tokyo After Dark',
    rating: 5,
    comment: `I've traveled to 40+ countries and this was one of the most memorable nights of my life. Our guide took us to places I never would have found alone. The izakaya in Golden Gai felt like stepping into a different century. Absolute magic.`,
  },
  {
    id: '2',
    name: 'Marcus Hoffmann',
    avatar: '/images/remote/avatar-52.jpg',
    nationality: '🇩🇪 Berlin, Germany',
    tour: 'Ancient Kyoto: Temples & Tea',
    rating: 5,
    comment: `The tea ceremony alone was worth the entire trip. Our host spoke about 500 years of tradition and you could feel the weight of that history. The ryokan was flawless. Yoru Japan curated every detail perfectly.`,
  },
  {
    id: '3',
    name: 'Priya Nair',
    avatar: '/images/remote/avatar-44.jpg',
    nationality: '🇬🇧 London, UK',
    tour: 'Osaka Culinary Deep Dive',
    rating: 5,
    comment: `As a food writer, I'm almost impossible to impress. Yoru Japan managed it effortlessly. The chef at the cooking class was extraordinary, and Kuromon Market at sunrise is something I'll never forget. Already planning my return.`,
  },
]

// ── STATS ─────────────────────────────────────────────────────
export const stats = [
  { label: 'Travelers Hosted',    value: 12480, suffix: '+' },
  { label: 'Tours Available',     value: 48,    suffix: '' },
  { label: 'Average Rating',      value: 4.9,   suffix: '★' },
  { label: 'Years of Experience', value: 9,     suffix: '' },
]

// ── TOUR CATEGORIES ───────────────────────────────────────────
export const tourCategories = [
  { id: 'cultural',    label: 'Cultural',    icon: '⛩️', description: 'Temples, traditions & history' },
  { id: 'culinary',   label: 'Culinary',    icon: '🍜', description: 'Food markets & cooking classes' },
  { id: 'city',       label: 'City Life',   icon: '🏙️', description: 'Urban exploration & nightlife' },
  { id: 'nature',     label: 'Nature',      icon: '🌸', description: 'Mountains, forests & gardens' },
  { id: 'adventure',  label: 'Adventure',   icon: '⛷️', description: 'Skiing, hiking & outdoor sports' },
  { id: 'luxury',     label: 'Luxury',      icon: '✨', description: 'Premium experiences & ryokan stays' },
  { id: 'seasonal',   label: 'Seasonal',    icon: '🍁', description: 'Cherry blossom, snow & autumn' },
  { id: 'photography',label: 'Photography', icon: '📸', description: 'Iconic shots & hidden perspectives' },
]
