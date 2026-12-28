// Single source of truth for the portfolio.
// Used by the React app AND by the build-time SEO generator (seo/plugin.ts),
// so keep this file free of browser/Vite-only APIs (no import.meta, no JSX).

export const SITE = {
  // Public URL of the site, no trailing slash. Change this if you move to a custom domain
  // (and update `base` in vite.config.ts to match the path part).
  url: 'https://syedayeshulhassanbukhari.github.io/sudo-ayesh',
  base: '/sudo-ayesh/',
  name: 'sudo-ayesh',
  locale: 'en_US',
  themeColor: '#1e293b',
  ogImage: 'og-image.png',
  // Paste the content value from Google Search Console's "HTML tag" verification here.
  googleSiteVerification: '40yO3If85OFisK48PBN2WkJmUKkgIF8GnhdnuRVCa0s',
};

export const PROFILE = {
  name: 'Ayesh Ul Hassan',
  firstName: 'Ayesh',
  handle: 'sudo-ayesh',
  role: 'Game Developer',
  tagline: 'Founder, Odd Studios | Game Developer | Unreal Engine 5 | Roblox',
  studio: { name: 'Odd Studios', url: 'https://oddstudios.nucleusgrowthsystems.com/' },
  location: 'Peshawar, Pakistan',
  email: 'ayeshulhassan@gmail.com',
  phone: '+92-331-9304910',
  phoneHref: 'tel:+923319304910',
  photo: 'Main-Image.jpeg',
  avatar: 'avatar.png',
  resume: 'Ayesh-Ul-Hassan-CV.pdf',
  intro: [
    'Founder of Odd Studios, a Roblox game studio.',
    'Game developer working across Unreal Engine 5, Roblox Studio and Unity, specialising in player controllers, stealth mechanics and NPC AI, plus VFX and UI/UX systems.',
    'Shipped Locked In Fear, a UE5 horror-survival game that pulled in 500+ wishlists before full release.',
    'Software Engineering student at CUSIT, Peshawar, and the sole VFX artist on Vermilian Mask at Zehn Studio 26.',
  ],
  summary:
    'Founder of Odd Studios. Game developer working across Unreal Engine 5, Roblox Studio and Unity. Builds player controllers, stealth mechanics and NPC AI in UE5, and VFX and UI/UX systems in Roblox. Shipped Locked In Fear, a UE5 horror-survival game with 500+ wishlists before full release.',
  socials: [
    { label: 'GitHub', url: 'https://github.com/syedayeshulhassanbukhari' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/syedaishulhassan' },
    { label: 'itch.io', url: 'https://sudo-ayesh.itch.io/' },
    { label: 'Fiverr', url: 'https://www.fiverr.com/syedaish' },
    { label: 'Odd Studios', url: 'https://oddstudios.nucleusgrowthsystems.com/' },
  ],
  languages: [
    { name: 'English', code: 'en' },
    { name: 'Urdu', code: 'ur' },
    { name: 'Hindi', code: 'hi' },
  ],
  timezone: 'PKT, UTC+5',
};

// Freelance services, mirroring the live Fiverr gigs. Keep prices and delivery times in sync
// with the gigs' Basic package (Fiverr FAQ + gig PDFs quote the same numbers).
export interface Service {
  slug: string;
  title: string;
  summary: string;
  includes: string[];
  priceFrom: number; // USD, Basic package
  deliveryDays: number; // Basic package
  url: string;
  icon: 'game' | 'ui' | 'vfx';
}

export const SERVICES: Service[] = [
  {
    slug: 'roblox-full-game',
    title: 'Roblox Full Game Development',
    summary:
      'Complete Roblox games built in Roblox Studio: simulators, tycoons, brainrot and obby games, from a one-mechanic prototype to a trending-style multiplayer game.',
    includes: [
      'Custom Luau scripting for the core gameplay loop',
      'DataStore saving so players keep progress',
      'Game Passes, Developer Products and a shop',
      'Leaderboards, badges and mobile + PC friendly UI',
    ],
    priceFrom: 30,
    deliveryDays: 5,
    url: 'https://www.fiverr.com/syedaish/create-a-roblox-full-game-simulator-tycoon-or-brainrot-game',
    icon: 'game',
  },
  {
    slug: 'roblox-ui',
    title: 'Roblox UI, GUI & HUD Design',
    summary:
      'Custom Roblox interfaces that match your game\'s style: HUDs, menus, shops, inventories and loading screens, designed mobile-first.',
    includes: [
      'HUDs, main menus, shops, inventories and settings',
      'Custom buttons, icons, frames and currency bars',
      'Hover, click, pop-up and shine UI animations',
      'PNG assets ready for Studio, plus editable source files',
    ],
    priceFrom: 15,
    deliveryDays: 2,
    url: 'https://www.fiverr.com/syedaish/design-professional-roblox-ui-ux-gui-and-vfx',
    icon: 'ui',
  },
  {
    slug: 'roblox-vfx',
    title: 'Roblox Anime & Combat VFX',
    summary:
      'Stylised Roblox visual effects for combat and abilities: slashes, beams, auras, impacts and full anime skill sets, optimised for mobile.',
    includes: [
      'Slashes, dashes, energy beams and domain expansions',
      'Elemental magic, portals, auras and hit sparks',
      'Clean particle and mesh budgets for mobile and PC',
      'Delivered as organised .rbxm or .rbxl files',
    ],
    priceFrom: 15,
    deliveryDays: 2,
    url: 'https://www.fiverr.com/syedaish/do-high-quality-roblox-anime-or-stylized-vfx',
    icon: 'vfx',
  },
];

// Headline numbers shown in the hero (and quoted in structured data / llms.txt).
export const STATS: { value: number; suffix?: string; label: string }[] = [
  { value: 500, suffix: '+', label: 'Wishlists on Locked In Fear' },
  { value: 255, suffix: '+', label: 'Game-ready 3D models' },
  { value: 4, label: 'Game engines: UE5, Roblox, Unity, Godot' },
];

export interface TimelineItem {
  date: string;
  title: string;
  org: string;
}

export const EXPERIENCE: TimelineItem[] = [
  { date: '2026 - PRESENT', title: 'Founder', org: 'Odd Studios · Roblox game studio' },
  { date: 'MAY 2026 - PRESENT', title: 'Junior Roblox Developer', org: 'Zehn Studio 26 · Vermilian Mask' },
  { date: 'JUN 2026 - JUL 2026', title: 'Unreal Engine Intern', org: 'CUSIT Battle Zone · Investigation 51' },
  { date: '2025 - 2026', title: 'Gameplay Programmer (Final Year Project)', org: 'City University of Science & IT · Locked In Fear' },
  { date: 'JUL 2025 - AUG 2025', title: 'Application Development Intern', org: 'Dev-Spire Solutions' },
];

export const EDUCATION: TimelineItem[] = [
  { date: 'OCT 2022 - PRESENT', title: 'B.CS in Software Engineering', org: 'City University of Science and IT, Peshawar' },
  { date: '2020 - 2022', title: 'F.Sc in Computer Science', org: 'Peshawar Model Degree College' },
];

export const CERTIFICATIONS: TimelineItem[] = [
  { date: '2023', title: 'NAVTTC Graphic Designing Certificate', org: 'Xpert IT Solution' },
  { date: '2022', title: 'Diploma in Information Technology', org: 'Xpert IT Solution' },
];

export const FOCUS_AREAS: { name: string; tone: 'blue' | 'white' | 'orange' }[] = [
  { name: 'Gameplay Programming', tone: 'blue' },
  { name: 'NPC AI & Stealth Systems', tone: 'white' },
  { name: 'VFX & UI/UX', tone: 'orange' },
  { name: 'Performance Profiling', tone: 'white' },
  { name: 'Level Design', tone: 'blue' },
];

// `icon` is a simple-icons export name (see src/components/SkillIcon.tsx); omit it for a text badge.
export interface Skill {
  name: string;
  icon?: string;
  badge?: string;
}

export const CORE_SKILLS: Skill[] = [
  { name: 'Unreal Engine 5', icon: 'siUnrealengine' },
  { name: 'C++', icon: 'siCplusplus' },
  { name: 'Blueprints', icon: 'siBlueprint' },
  { name: 'Roblox Studio', icon: 'siRobloxstudio' },
  { name: 'Luau', icon: 'siLua' },
  { name: 'Unity', icon: 'siUnity' },
  { name: 'C#', badge: 'C#' },
];

export const SECONDARY_SKILLS: Skill[] = [
  { name: 'Blender', icon: 'siBlender' },
  { name: 'Git', icon: 'siGit' },
  { name: 'GitHub', icon: 'siGithub' },
  { name: 'Figma', icon: 'siFigma' },
  { name: 'Notion', icon: 'siNotion' },
  { name: 'Flutter', icon: 'siFlutter' },
  { name: 'Dart', icon: 'siDart' },
  { name: 'Firebase', icon: 'siFirebase' },
  { name: 'Supabase', icon: 'siSupabase' },
  { name: 'SQL', icon: 'siMysql' },
];

export type ProjectCategory = 'Games' | 'Roblox' | '3D Art' | 'Work' | 'Apps & Web';
export type ProjectStatus = 'Wishlist' | 'In Development' | 'Live' | 'Shipped' | 'Completed';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'play' | 'site' | 'devlog' | 'video' | 'code' | 'store';
}

export interface ProjectVideo {
  youtube: string; // video id
  title: string;
  description: string;
  poster: string; // path inside /public
  uploaded: string; // ISO date with timezone
  duration: string; // ISO 8601, e.g. "PT1M"
}

export interface Project {
  slug: string;
  title: string;
  kind: string; // short genre/type line, e.g. "UE5 Horror Survival"
  summary: string; // one or two sentences for cards + meta descriptions
  overview: string[]; // paragraphs for the project page
  highlights: string[];
  role: string;
  team?: string;
  org?: string;
  engine: string;
  engineIcon?: string; // simple-icons export name, used for placeholder art
  period: string; // human readable
  sortKey: string; // YYYY-MM, used for ordering + the timeline
  status?: ProjectStatus;
  categories: ProjectCategory[];
  tags: string[];
  links: ProjectLink[];
  image?: string; // cover image, path inside /public
  imageFit?: 'cover' | 'contain'; // 'contain' for portrait images so nothing gets cropped
  gallery?: { src: string; caption: string }[]; // extra screenshots shown on the project page
  video?: ProjectVideo; // shown at the top of the project page instead of the cover, also structured data
  platforms?: string[]; // for games with downloads; goes into the search data
  accent: string; // hex used for placeholder art when there's no image
  clientWork?: boolean;
  // Set for tools and programs, so search engines get "software" data instead of "video game".
  software?: { category: string; os: string; repo: string; languages: string[] };
  badge?: { url: string; image: string; alt: string; width: number; height: number }; // badge of a directory that lists the project; Serverdex checks that this link stays
  faq?: { q: string; a: string }[]; // questions on the project page, also structured data and llms-full.txt
}

// Downloads of the small Godot games. A new version gets a new release tag: change it here.
const GAME_FILES = 'https://github.com/syedayeshulhassanbukhari/sudo-ayesh/releases/download/games-v0.1';

export const SHADOW_FILES = 'https://github.com/syedayeshulhassanbukhari/sudo-ayesh/releases/download/shadow-switch-rooms-v1.0';

const installFaq = (game: string) => [
  {
    q: `How do I install ${game} on Android?`,
    a: 'Download the APK file and open it. Android asks once if your browser may install apps: allow it, then choose Install. It needs Android 7 or newer on a 64-bit phone. The game asks for one permission, vibration.',
  },
  {
    q: `Is ${game} free?`,
    a: 'Yes. It is free, has no ads and works offline.',
  },
];

// Order here is the order on the page (List view). The Timeline view sorts by `sortKey`.
export const PROJECTS: Project[] = [
  {
    slug: 'shadow-switch-rooms',
    title: 'Shadow Switch Rooms',
    kind: 'Godot 4 Light and Shadow Puzzle Game',
    summary:
      'A calm 2D puzzle game for Android and Windows: move the lamp, turn shadows into bridges and freeze one to reach the door.',
    overview: [
      'Every room has a lamp on a rail and blocks that hang above the gaps. A shadow that falls across a gap becomes a bridge. Slide the lamp, move the blocks, and walk a small round character to the door.',
      'One shadow can be frozen, so it stays while the light moves on. Later rooms add star switches that need light and lanterns that let you change the room on the way. There are ten rooms in two chapters, the Night House and the Moonlit Greenhouse, with no timers, lives or fail screens.',
    ],
    highlights: [
      'Shadows are worked out from the real positions of the lamp and the blocks, so the picture and the puzzle always match.',
      'Freeze keeps one shadow in place, which makes the order of the moves the real puzzle.',
      'A small moth shows the next step when a player is stuck, and can be switched off.',
      'Art made in Blender, with hand-made buttons, signs and menus in the same style.',
      'Music and sounds made with code, separate volume settings, vibration and a calm mode with less movement.',
      'Automatic tests play the rooms with real touches, to check that they can be finished.',
    ],
    role: 'Solo developer',
    engine: 'Godot 4',
    engineIcon: 'siGodotengine',
    period: '2026',
    sortKey: '2026-12',
    status: 'Live',
    categories: ['Games'],
    tags: ['Godot 4', 'GDScript', 'Puzzle', 'Cozy', 'Blender', 'Android', 'Windows'],
    platforms: ['Android', 'Windows'],
    links: [
      { label: 'Download for Android', url: `${SHADOW_FILES}/Shadow-Switch-Rooms.apk`, kind: 'play' },
      { label: 'Download for Windows', url: `${SHADOW_FILES}/Shadow-Switch-Rooms-Windows.zip`, kind: 'site' },
      { label: 'Watch trailer', url: 'https://syedayeshulhassanbukhari.github.io/sudo-ayesh/media/godot/shadow-switch-rooms-trailer.mp4', kind: 'video' },
    ],
    image: 'projectImages/shadow-switch-rooms/cover.webp',
    gallery: [
      { src: 'projectImages/shadow-switch-rooms/freeze.webp', caption: 'The frozen shadow stays as a bridge while the lamp lights the star' },
      { src: 'projectImages/shadow-switch-rooms/two-bridges.webp', caption: 'Two gaps and two blocks in the Night House' },
      { src: 'projectImages/shadow-switch-rooms/twin-stars.webp', caption: 'Twin Stars, a room in the Moonlit Greenhouse' },
      { src: 'projectImages/shadow-switch-rooms/rooms.webp', caption: 'The room list hangs on a string' },
    ],
    accent: '#ffc95c',
    faq: installFaq('Shadow Switch Rooms'),
  },
  {
    slug: 'pixel-war',
    title: 'Pixel War',
    kind: 'Godot 4 Pixel-Art Action Game',
    summary:
      'A side-view pixel-art action game I made solo in Godot 4, out free for Android and Windows: five worlds, fifteen stages, five bosses, eight weapons and six skills.',
    overview: [
      'Pixel War is a side-view action campaign. An armoured knight fights through five cursed worlds (Ashen Crypt, Frostbite Cavern, Thornwood, Ember Forge and Void Rift), three stages each, the third ending in a boss.',
      'I built it alone in Godot 4 with GDScript: combat, enemy and boss AI, hazards, the shop and upgrade loop, saving, touch and gamepad controls, and the game\'s website. It ships as an Android APK and a single Windows EXE.',
    ],
    highlights: [
      'Eight weapons with their own reach, hit timing and effects (crits, stuns, sweeps, lifesteal), swapped in the shop\'s Armory.',
      'Six skills with elemental rules: fire melts ice, frozen enemies shatter. Unlocked by clearing stages, upgraded with coins.',
      'Five bosses with readable telegraphs and an enraged second phase.',
      'Frame-by-frame pixel effects, streamed per stage by a threaded loading screen so phones only hold what the stage needs.',
      'Mobile-first: multi-touch controls, any aspect ratio from 4:3 to 21:9, notch-safe HUD, adjustable button size.',
      'Trailer recorded in-engine with Godot\'s Movie Maker and a director script that plays the game by itself.',
    ],
    role: 'Solo developer',
    engine: 'Godot 4',
    engineIcon: 'siGodotengine',
    period: '2026',
    sortKey: '2026-11',
    status: 'Live',
    categories: ['Games'],
    tags: ['Godot 4', 'GDScript', 'Pixel art', 'Android', 'Windows', 'Boss fights'],
    platforms: ['Android', 'Windows'],
    links: [
      { label: 'Download (Android & Windows)', url: 'https://syedayeshulhassanbukhari.github.io/Pixel-War/', kind: 'play' },
      { label: 'Watch trailer', url: 'https://syedayeshulhassanbukhari.github.io/sudo-ayesh/media/godot/pixel-war-trailer.mp4', kind: 'video' },
      { label: 'Source on GitHub', url: 'https://github.com/syedayeshulhassanbukhari/Pixel-War', kind: 'code' },
    ],
    image: 'projectImages/pixel-war/cover.webp',
    gallery: [
      { src: 'projectImages/pixel-war/shot_boss_void.webp', caption: 'Fighting the Eye of the Void with a greatsword' },
      { src: 'projectImages/pixel-war/shot_boss_toad.webp', caption: 'The Elder Toad boss in Thornwood' },
      { src: 'projectImages/pixel-war/shot_frost.webp', caption: 'Dagger flurry in the Frostbite Cavern' },
      { src: 'projectImages/pixel-war/shot_fight.webp', caption: 'Touch controls during a fight' },
    ],
    accent: '#c684ff',
  },
  {
    slug: 'comet-in-bloom',
    title: 'Comet in Bloom',
    kind: 'Godot 4 One-Touch Arcade Game',
    summary:
      'A calm one-touch arcade game for Android and Windows: you are a small comet made of ice, and you water planets until they bloom.',
    overview: [
      'Hold to circle a planet, let go to fly on. Every lap grows flowers, and every flower costs ice. The ice is both your water and your life, so the comet gets smaller as the garden grows. A planet in full bloom gives some ice back.',
      'There are 24 skies in three chapters, an endless mode called Long Night, and eight comets to unlock with stars. It is played upright with one thumb, and a sky takes under a minute.',
    ],
    highlights: [
      'One control for the whole game: hold and let go.',
      'Each flower plays the next note of a scale, so a full lap becomes a small melody.',
      'Clean flights, near misses and full blooms each have their own sound, movement and vibration.',
      'Three goals for each sky: get home, bloom every planet, save enough ice.',
      'A bot plays the skies in tests, to check that each one can be finished.',
    ],
    role: 'Solo developer',
    engine: 'Godot 4',
    engineIcon: 'siGodotengine',
    period: '2026',
    sortKey: '2026-12',
    status: 'Live',
    categories: ['Games'],
    tags: ['Godot 4', 'GDScript', 'Arcade', 'One-touch', 'Android', 'Windows'],
    platforms: ['Android', 'Windows'],
    links: [
      { label: 'Download for Android', url: `${GAME_FILES}/Comet-in-Bloom.apk`, kind: 'play' },
      { label: 'Download for Windows', url: `${GAME_FILES}/Comet-in-Bloom-Windows.zip`, kind: 'site' },
    ],
    image: 'projectImages/comet-in-bloom/cover.webp',
    gallery: [
      { src: 'projectImages/comet-in-bloom/bloom.webp', caption: 'One lap around a planet brings it into bloom' },
      { src: 'projectImages/comet-in-bloom/skies.webp', caption: 'Skies from the three chapters' },
      { src: 'projectImages/comet-in-bloom/goals.webp', caption: 'The sky map, the home star and the three goals' },
    ],
    accent: '#8b6cff',
    faq: installFaq('Comet in Bloom'),
  },
  {
    slug: 'the-dream-laundry',
    title: 'The Dream Laundry',
    kind: 'Godot 4 Shop Management Game',
    summary:
      'A cozy shop game for Android and Windows: sleepy animals bring their bad dreams, and you wash each one into the colour they wish for.',
    overview: [
      'You run a laundromat that opens at midnight. Put a dream in a drum, add soap, start the machine and hand the dream back. Red and blue make purple, yellow and blue make green, and all three make mud.',
      'Everything in one drum mixes, so two customers can solve each other\'s colour without any soap. Twenty nights lead from Moon Street to Cloud Station, and an endless Night Shift opens on the way.',
    ],
    highlights: [
      'Colour mixing as the main puzzle, with a bonus for a perfect pair.',
      'Fast service builds a rush that pays more coins.',
      'Upgrades between nights: more drums, faster motors, softer chairs, and decorations for the shop.',
      'Flat retro poster style without any outlines.',
      'Star goals for each night were set by measuring how much a test bot earns.',
    ],
    role: 'Solo developer',
    engine: 'Godot 4',
    engineIcon: 'siGodotengine',
    period: '2026',
    sortKey: '2026-12',
    status: 'Live',
    categories: ['Games'],
    tags: ['Godot 4', 'GDScript', 'Shop management', 'Cozy', 'Android', 'Windows'],
    platforms: ['Android', 'Windows'],
    links: [
      { label: 'Download for Android', url: `${GAME_FILES}/The-Dream-Laundry.apk`, kind: 'play' },
      { label: 'Download for Windows', url: `${GAME_FILES}/The-Dream-Laundry-Windows.zip`, kind: 'site' },
    ],
    image: 'projectImages/the-dream-laundry/cover.webp',
    gallery: [
      { src: 'projectImages/the-dream-laundry/pair.webp', caption: 'A perfect pair: two customers served from one drum' },
      { src: 'projectImages/the-dream-laundry/cloud-station.webp', caption: 'Cloud Station, the second half of the game' },
      { src: 'projectImages/the-dream-laundry/shop.webp', caption: 'Upgrades between the nights' },
      { src: 'projectImages/the-dream-laundry/nights.webp', caption: 'Moon Street, the first ten nights' },
    ],
    accent: '#ff6f59',
    faq: installFaq('The Dream Laundry'),
  },
  {
    slug: 'rhyme-before-bed',
    title: 'Rhyme Before Bed',
    kind: 'Godot 4 Roguelite Card Game',
    summary:
      'A roguelite card game for Android and Windows: put children to sleep with silly rhymes made from word cards.',
    overview: [
      'You hold seven word cards. Pick up to four, and they become a verse of a real poem. Rhymes and themes replace poker hands: a couplet is worth a little, four words that rhyme are worth a lot, and the order of the cards matters.',
      'A run has nine bedtimes, and every third child is fussy and changes a rule. Between bedtimes you buy plush toys and special words that change how verses count. Finished poems are kept in a book.',
    ],
    highlights: [
      '32 illustrated word cards, each with its own lines for the poem.',
      '24 plush toys that change the rules, with room for five on the shelf.',
      'Four starting books and four difficulty levels, plus endless bedtimes after a win.',
      'Cut paper picture-book style.',
      'Balance checked with bots that play whole runs, one simple and one careful.',
    ],
    role: 'Solo developer',
    engine: 'Godot 4',
    engineIcon: 'siGodotengine',
    period: '2026',
    sortKey: '2026-12',
    status: 'Live',
    categories: ['Games'],
    tags: ['Godot 4', 'GDScript', 'Card game', 'Roguelite', 'Android', 'Windows'],
    platforms: ['Android', 'Windows'],
    links: [
      { label: 'Download for Android', url: `${GAME_FILES}/Rhyme-Before-Bed.apk`, kind: 'play' },
      { label: 'Download for Windows', url: `${GAME_FILES}/Rhyme-Before-Bed-Windows.zip`, kind: 'site' },
    ],
    image: 'projectImages/rhyme-before-bed/cover.webp',
    gallery: [
      { src: 'projectImages/rhyme-before-bed/verse.webp', caption: 'Four cards become a verse' },
      { src: 'projectImages/rhyme-before-bed/toy-box.webp', caption: 'The Toy Box between bedtimes' },
      { src: 'projectImages/rhyme-before-bed/poems.webp', caption: 'Every finished poem is kept' },
      { src: 'projectImages/rhyme-before-bed/asleep.webp', caption: 'Mila is asleep' },
    ],
    accent: '#f7b538',
    faq: installFaq('Rhyme Before Bed'),
  },
  {
    slug: 'knit-beat',
    title: 'Knit Beat',
    kind: 'Godot 4 Rhythm Game',
    summary:
      'A cozy rhythm game for Android and Windows: every tap on the beat is a stitch, and the finished song is a scarf.',
    overview: [
      'Loops of wool slide down two yarns. Tap left or right when they reach the needles, and the scarf grows under your thumbs. Good timing gives a clean pattern, a miss leaves a loose loop, and the scarf shows both.',
      'At the end an animal friend puts the scarf on, and it stays in your wardrobe. There are six songs, each with an Easy and a Cable level, six friends and five wool colours.',
    ],
    highlights: [
      'The scarf is drawn stitch by stitch from how you played.',
      'Six songs written as note lists, so the game knows the exact time of every note.',
      'A sound delay test in Settings, for phones and wireless headphones.',
      'No failing in the middle of a song.',
      'Background, buttons and friends all look like wool and felt.',
    ],
    role: 'Solo developer',
    engine: 'Godot 4',
    engineIcon: 'siGodotengine',
    period: '2026',
    sortKey: '2026-12',
    status: 'Live',
    categories: ['Games'],
    tags: ['Godot 4', 'GDScript', 'Rhythm game', 'Cozy', 'Android', 'Windows'],
    platforms: ['Android', 'Windows'],
    links: [
      { label: 'Download for Android', url: `${GAME_FILES}/Knit-Beat.apk`, kind: 'play' },
      { label: 'Download for Windows', url: `${GAME_FILES}/Knit-Beat-Windows.zip`, kind: 'site' },
    ],
    image: 'projectImages/knit-beat/cover.webp',
    gallery: [
      { src: 'projectImages/knit-beat/scarf.webp', caption: 'From the first row to the finished scarf' },
      { src: 'projectImages/knit-beat/songs.webp', caption: 'The song list, a fast song and its result' },
      { src: 'projectImages/knit-beat/wardrobe.webp', caption: 'The wardrobe, a perfect end and the choice of friend and wool' },
    ],
    accent: '#e2a63b',
    faq: installFaq('Knit Beat'),
  },
  {
    slug: 'web-warden',
    title: 'Web Warden',
    kind: 'Godot 4 Defence Strategy Game',
    summary:
      'A defence game for Android and Windows: you are a tiny spider who guards a lantern by drawing the web around it, thread by thread.',
    overview: [
      'Moths and other night visitors fly to the lantern and drink its light. You draw threads between twigs to stop them, and the spider runs along those threads to tuck each visitor in. It can only walk on silk, so the web is also your road network.',
      'Nobody gets hurt. In the morning the visitors fly home and leave gifts, and you choose one of three. There are twelve nights in a garden and an old attic, and an endless mode called Long Dark.',
    ],
    highlights: [
      'Free drawing: new knots appear where threads cross, and small triangles hold twice as long.',
      'Seven kinds of visitors, from gnats to a ghost moth that only triangles can hold.',
      'Twelve gifts that change how the next nights play.',
      'Moonlit silhouettes where only the important things glow.',
      'The spider\'s legs are animated in code, so they step on the threads you drew.',
    ],
    role: 'Solo developer',
    engine: 'Godot 4',
    engineIcon: 'siGodotengine',
    period: '2026',
    sortKey: '2026-12',
    status: 'Live',
    categories: ['Games'],
    tags: ['Godot 4', 'GDScript', 'Tower defence', 'Strategy', 'Android', 'Windows'],
    platforms: ['Android', 'Windows'],
    links: [
      { label: 'Download for Android', url: `${GAME_FILES}/Web-Warden.apk`, kind: 'play' },
      { label: 'Download for Windows', url: `${GAME_FILES}/Web-Warden-Windows.zip`, kind: 'site' },
    ],
    image: 'projectImages/web-warden/cover.webp',
    gallery: [
      { src: 'projectImages/web-warden/garden.webp', caption: 'A full web in the garden' },
      { src: 'projectImages/web-warden/attic.webp', caption: 'The Old Attic, with two spiders' },
      { src: 'projectImages/web-warden/gifts.webp', caption: 'Morning gifts: take one of three' },
      { src: 'projectImages/web-warden/nights.webp', caption: 'The twelve nights' },
    ],
    accent: '#8ef0d8',
    faq: installFaq('Web Warden'),
  },
  {
    slug: 'flex-mcp',
    title: 'FLEX Roblox MCP',
    kind: 'Connects Claude, Cursor & Codex to Roblox Studio',
    summary:
      'A free Windows program that connects Claude, Cursor, Codex, VS Code and other AI apps to Roblox Studio, so they can read and edit scripts, build, playtest and take pictures.',
    overview: [
      'FLEX Roblox MCP (FLEX MCP for short) is an open-source MCP server for Roblox Studio. MCP (Model Context Protocol) is the standard that lets an AI app use other programs. With FLEX, you ask in your own words, for example "add a sprint button, start a playtest and check that it works", and the AI does it in the open place.',
      'One setup file finds the AI apps on the PC, adds FLEX to the ones you choose and installs the Studio plugin. A panel in Studio shows the connection, keeps your keys and checks your setup for mistakes.',
      'FLEX is my rewrite in Rust of the open-source robloxstudio-mcp by Chrrxs. In my tests of version 1.0 in December 2026 on one PC, its server started in 14 ms instead of 529 ms and used 3 MB of memory instead of 84 MB while idle. Finding, reading and editing five scripts, taking a picture and undoing it took 5 calls instead of 14. Work inside Studio is not faster.',
    ],
    highlights: [
      '54 tools: scripts, properties, playtests with one or more players, pictures, video, profilers, Creator Store and more.',
      'One undo for each change the AI makes, script text included.',
      'An edit that would stop a working script from compiling is refused and marked, while the other scripts of the same edit are saved.',
      'Installer for 22 AI apps, which backs up every settings file before it changes it.',
      'API keys are pasted in Studio and stay on the PC, so the AI never sees them.',
      'Models come from the open Blender project into Studio with one request.',
    ],
    role: 'Developer',
    engine: 'Rust, Luau',
    engineIcon: 'siRust',
    period: '2026',
    sortKey: '2026-12',
    status: 'Live',
    categories: ['Roblox', 'Apps & Web'],
    tags: ['MCP server', 'Roblox Studio', 'Rust', 'Luau', 'Claude', 'Cursor', 'Codex', 'Windows'],
    links: [
      { label: 'Download for Windows', url: 'https://github.com/syedayeshulhassanbukhari/FLEX-MCP/releases/latest', kind: 'play' },
      { label: 'Watch on YouTube', url: 'https://youtu.be/4YKqx5QJchA', kind: 'video' },
      { label: 'Source and docs on GitHub', url: 'https://github.com/syedayeshulhassanbukhari/FLEX-MCP', kind: 'code' },
    ],
    image: 'projectImages/flex-mcp/cover.webp',
    video: {
      youtube: '4YKqx5QJchA',
      title: 'FLEX Roblox MCP: Let AI Build in Roblox Studio (Free, Open Source)',
      description: 'One minute with FLEX MCP: an AI app builds a rainbow path with coins in Roblox Studio, playtests it, has a broken script edit refused, and one undo takes a change back. Recorded in Studio with prepared requests; waiting times are cut.',
      poster: 'projectImages/flex-mcp/video.webp',
      uploaded: '2026-12-25T01:20:00+05:00',
      duration: 'PT1M',
    },
    gallery: [
      { src: 'projectImages/flex-mcp/cover.webp', caption: 'The FLEX MCP panel in Studio' },
      { src: 'projectImages/flex-mcp/setup.webp', caption: 'Check my setup finds two mistakes and says how to fix them' },
      { src: 'projectImages/flex-mcp/keys.webp', caption: 'Keys are added in Studio, not in the chat' },
    ],
    accent: '#1f5eff',
    software: { category: 'DeveloperApplication', os: 'Windows 10, Windows 11', repo: 'https://github.com/syedayeshulhassanbukhari/FLEX-MCP', languages: ['Rust', 'Luau'] },
    badge: {
      url: 'https://serverdex.io/server/io-github-syedayeshulhassanbukhari-flex-roblox-mcp?utm_source=badge',
      image: 'https://serverdex.io/brand/badge.svg',
      alt: 'FLEX MCP for Roblox Studio — listed on Serverdex',
      width: 123,
      height: 40,
    },
    faq: [
      {
        q: 'How do I connect Claude, Cursor or Codex to Roblox Studio?',
        a: 'Download FLEX-MCP-Setup.exe from the newest release on GitHub and double-click it. Choose your AI apps, then restart them and Studio. In Studio, open Plugins > FLEX MCP: it says Connected. The file is not signed, so Windows may ask first: choose More info, then Run anyway.',
      },
      {
        q: 'How is FLEX Roblox MCP different from the MCP server built into Roblox Studio?',
        a: 'Roblox\'s own server comes with Studio, also works on Mac, and can create meshes, materials and avatars from text. FLEX is a separate, free program for Windows. It adds things that Roblox\'s tool list did not name in December 2026: edits to several scripts in one call, playtests with several players, breakpoints, profilers, models from Blender and a panel that checks your setup. If you only need the basics, start with Roblox\'s own.',
      },
      {
        q: 'Which AI apps work with FLEX Roblox MCP?',
        a: 'The setup supports 22 apps, among them Claude Code, Claude Desktop, Codex, Cursor, VS Code, Antigravity, Gemini CLI, Windsurf, Copilot CLI, OpenCode, Zed, Cline, Roo Code, Kiro and LM Studio. It is tested with Claude Code. The setup writes the settings for the other apps, but I have not tried each one yet.',
      },
      {
        q: 'Is FLEX Roblox MCP free and safe to use?',
        a: 'It is free and open source under the MIT licence, and its code is on GitHub. It runs on your own PC. The AI can change everything in the open place, so save before big changes. Ctrl+Z takes back its edits to the place.',
      },
    ],
  },
  {
    slug: 'dainty-gulli-danda',
    title: 'Dainty: Gulli Danda',
    kind: 'Roblox Multiplayer Sports Game',
    summary:
      'A multiplayer Roblox take on Gulli Danda, the South Asian street game: six modes on three hand-built arenas, with timing-based hitting, fielding and a full meta loop.',
    overview: [
      'Dainty brings Gulli Danda, a street game played across Pakistan and India, to Roblox. Pop the gulli, time the swing as it drops, and drive it into the gaps while the other team tries to catch it.',
      'Up to six players per server with bots filling empty slots, six modes (Quick Dainty, Street Clash, Championship, Traditional, Co-op Distance and Target Smash) and three arenas: a Pakistani street, a suburban backyard and a Japanese summer festival. Every arena kit, bat skin and outfit was modelled in Blender for the game.',
      'Rules and rewards are server-authoritative; coins, ranks, quests, daily rewards, a locker and parties sit on top of the core loop.',
    ],
    highlights: [
      'Timing-based hitting with Good / Perfect / DAINTY (±16 ms) windows, aim ring, loft or drive, juggles and banked shots.',
      'Fielding with catch, bobble and dive windows, plus bot fielders that read the gaps.',
      'Session system: Play Now queue, bot fill and takeover, arena vote, spectate and play-next.',
      'Three Blender arena kits (66 pieces), 14 gulli/danda skins and team kits, all live in 3D on this site.',
      'Mobile-first HUD with touch controls, tested on phone, tablet and PC layouts.',
    ],
    role: 'Game Developer (systems, UI, 3D)',
    engine: 'Roblox Studio',
    engineIcon: 'siRoblox',
    period: 'Oct 2026 — Present',
    sortKey: '2026-10',
    status: 'In Development',
    categories: ['Games', 'Roblox'],
    tags: ['Roblox Studio', 'Luau', 'Multiplayer', 'Blender', 'UI/UX', 'Game Design'],
    links: [],
    image: 'media/dainty/g-m3-zones.webp',
    gallery: [
      { src: 'media/dainty/home.webp', caption: 'Home screen: Play Now, modes, practice, locker and quests.' },
      { src: 'media/dainty/match-hud.webp', caption: 'Match HUD in Street Clash.' },
      { src: 'media/dainty/g-timing-feedback.webp', caption: 'Timing feedback on the swing.' },
      { src: 'media/dainty/g-m2-drive.webp', caption: 'Driving the gulli low through the gap.' },
      { src: 'media/dainty/practice-ground.webp', caption: 'The Practice Ground and first-visit tutorial.' },
      { src: 'media/dainty/modes.webp', caption: 'Six modes: four PvP, two co-op.' },
      { src: 'media/dainty/k-lions-kit.webp', caption: 'Team kits: Lahore Lions.' },
      { src: 'media/dainty/locker.webp', caption: 'Locker with skins and outfits.' },
      { src: 'media/dainty/g-m4-street-board.webp', caption: 'Street arena scoreboard.' },
      { src: 'media/dainty/m-iphone7-match-hud.webp', caption: 'Mobile HUD on a small phone.' },
      { src: 'media/dainty/blender-overview.webp', caption: 'The Blender arena kits.' },
    ],
    accent: '#f59e0b',
  },
  {
    slug: 'mma-combat-vfx',
    title: 'MMA Combat VFX',
    kind: 'Roblox Combat VFX Pack + Showcase',
    summary:
      'A Roblox combat VFX pack and a cinematic MMA showcase arena: hits, blocks, guard breaks, slams and paint-style Critical Art finishers.',
    overview: [
      'A drop-in combat VFX runtime for Roblox with 13 effect prefabs and 14 original textures, plus an MMA cage arena that plays a choreographed 30-move showcase on a loop.',
      'Effects are pooled and scale with a quality setting; hits auto-pick the contact limb, and every heavy strike layers hit-stop, camera shake, a victim flash and a wind-up glint.',
    ],
    highlights: [
      'Core runtime: Play, Hit, Guard, Ground, Trails, Afterimage and HitStop, pooled for mobile.',
      'Critical Arts with brush-stroke paint finishers: Crimson Dragon Rush, Thunder Knee Storm, Gravity Sumo Crash and Jade Tempest.',
      'Impact frames, rock craters that copy the floor, and directional camera shake.',
      'Cinematic showcase director with move list, hold/auto and clean-recording mode.',
    ],
    role: 'VFX Artist & Scripter',
    engine: 'Roblox Studio',
    engineIcon: 'siRoblox',
    period: 'Oct 2026',
    sortKey: '2026-10',
    status: 'Completed',
    categories: ['Roblox'],
    tags: ['Roblox Studio', 'VFX', 'Luau', 'Particles', 'Combat'],
    links: [],
    image: 'media/vfx/crimson_finish.webp',
    gallery: [
      { src: 'media/vfx/finisher.webp', caption: 'Finisher.' },
      { src: 'media/vfx/inferno_fist.webp', caption: 'Inferno Fist.' },
      { src: 'media/vfx/guard_break.webp', caption: 'Guard Break.' },
      { src: 'media/vfx/perfect_block.webp', caption: 'Perfect Block.' },
      { src: 'media/vfx/thunder_finish.webp', caption: 'Thunder Knee Storm finisher.' },
      { src: 'media/vfx/jade_finish.webp', caption: 'Jade Tempest finisher.' },
      { src: 'media/vfx/arena-cage.webp', caption: 'The MMA cage arena.' },
    ],
    accent: '#3b82f6',
  },
  {
    slug: 'locked-in-fear',
    title: 'Locked In Fear',
    kind: 'UE5 Horror Survival',
    summary:
      'A UE5 horror-survival game shipped as my final year project with a 3-person team: 500+ wishlists before full release, with enemy AI that hears your real microphone.',
    overview: [
      'Locked In Fear is a horror-survival game built end-to-end in Unreal Engine 5 within a 6-month academic deadline, alongside a 3-person team. The public website is live, with promotional gameplay content, and the game attracted 500+ wishlisted users before full release.',
      'I owned the core systems from pre-production through to live deployment: stealth mechanics, collision systems, level design and player controller logic, all guided by a full Game Design Document.',
    ],
    highlights: [
      'Multi-layer enemy AI built on Unreal\'s AI Perception Component: sight detection, hearing detection and live microphone input, so the AI reacts to both player actions and real-world sound.',
      'Converted tightly coupled Blueprint systems to C++ to fix critical frame drops and texture overflow issues, reaching stable frame rates on GTX 1050-class hardware.',
      'Stealth, collision, level design and player controller owned end-to-end.',
      'Full Game Design Document available on request.',
    ],
    role: 'Gameplay Programmer',
    team: '3 people',
    org: 'City University of Science & IT (Final Year Project)',
    engine: 'Unreal Engine 5',
    engineIcon: 'siUnrealengine',
    period: '2025 — 2026',
    sortKey: '2025-09',
    status: 'Wishlist',
    categories: ['Games'],
    tags: ['Unreal Engine 5', 'C++', 'Blueprints', 'AI Perception', 'Stealth', 'Level Design'],
    links: [
      { label: 'Website', url: 'https://lockedinfear.me/', kind: 'site' },
      { label: 'Watch gameplay', url: 'https://youtu.be/OZscZ-Jd4sU', kind: 'video' },
    ],
    image: 'projectImages/locked-in-fear.jpg',
    accent: '#16a34a',
  },
  {
    slug: 'vermilian-mask',
    title: 'Vermilian Mask',
    kind: 'Roblox Experience',
    summary:
      'A live Roblox project at Zehn Studio 26. I\'m the sole VFX artist and own its UI/UX, from concept through in-Studio integration.',
    overview: [
      'Vermilian Mask is a live Roblox project at Zehn Studio 26. I own the game\'s entire VFX pipeline and its UI/UX design.',
      'This is client work for the studio, so source and builds aren\'t public.',
    ],
    highlights: [
      'Sole VFX artist: designed and implemented every visual effect in the game, including ability, impact and environmental effects.',
      'Owned the VFX pipeline from concept through in-Studio integration.',
      'Combined VFX and UI/UX ownership within a single production pipeline.',
      'Ramped up on Roblox Studio and Lua-based tooling within the first three months on the team.',
    ],
    role: 'VFX Artist & UI/UX Designer',
    org: 'Zehn Studio 26',
    engine: 'Roblox Studio',
    engineIcon: 'siRobloxstudio',
    period: 'May 2026 — Present',
    sortKey: '2026-05',
    status: 'Live',
    categories: ['Roblox', 'Work'],
    tags: ['Roblox Studio', 'Luau', 'VFX', 'UI/UX'],
    links: [],
    accent: '#dc2626',
    clientWork: true,
  },
  {
    slug: 'founders-360',
    title: 'Founders 360',
    kind: 'Software House Website',
    summary:
      'The website for Founders 360, a Khyber Pakhtunkhwa software house that builds web, mobile, game and AI products and trains developers alongside universities.',
    overview: [
      'Founders 360 is a software house in Khyber Pakhtunkhwa that builds web, mobile, game and AI products for clients, and runs an academy that trains project-ready developers in partnership with universities and IT Board KP.',
      'The site presents the company\'s four service disciplines, six academy training tracks, internship domains, flagship builds and university partnerships, and gives clients a "Start a project" funnel.',
    ],
    highlights: [
      'Service pages for web, mobile, game and AI development.',
      'Academy section covering six training tracks, from Full-Stack Web to Unreal Engine 5 and Deep Learning, each ending in a deployed capstone.',
      'Showcase of 36 track builds, plus internship and partner sections.',
      'Built with Next.js and deployed on Vercel, with light and dark themes.',
    ],
    role: 'Web Developer',
    org: 'Founders 360',
    engine: 'Next.js',
    engineIcon: 'siNextdotjs',
    period: 'Oct 2026',
    sortKey: '2026-10',
    status: 'Live',
    categories: ['Apps & Web'],
    tags: ['Next.js', 'React', 'Vercel', 'Web Design'],
    links: [{ label: 'Visit site', url: 'https://founders-360.vercel.app/', kind: 'site' }],
    image: 'projectImages/founders-360.jpg',
    accent: '#2563eb',
  },
  {
    slug: 'flowtiva',
    title: 'Flowtiva',
    kind: 'AI Agency Website',
    summary:
      'A client website for Flowtiva, a Peshawar AI agency offering calling agents, automation, custom GPTs and AI avatars, with Google and phone-OTP sign-in and consultation booking.',
    overview: [
      'Flowtiva is an AI agency based in Peshawar. I built their marketing site and client portal, which presents five service lines: AI calling agents, automation systems, AI marketing, custom GPT development, and voice and video avatars.',
      'Beyond the landing page, the site has a Supabase-backed sign-in (Google OAuth or phone OTP) leading to a client dashboard, a consultation booking page powered by Calendly, a demos page, a "Suggested Knowledge" articles section, and a community feedback form where visitors can submit testimonials with a rating.',
    ],
    highlights: [
      'Responsive landing page with service cards, a "Why choose us" stats block, knowledge articles and a contact section.',
      'Authentication with Supabase: Google sign-in and phone-number OTP, gating a client dashboard.',
      'Community feedback form that stores testimonials and ratings in Supabase.',
      'Consultation booking flow embedding Calendly scheduling.',
      'Built with React and Tailwind CSS, deployed on Vercel.',
    ],
    role: 'Web Developer',
    org: 'Flowtiva (client)',
    engine: 'React',
    engineIcon: 'siSupabase',
    period: 'Client Project',
    sortKey: '2026-01',
    status: 'Live',
    categories: ['Apps & Web', 'Work'],
    tags: ['React', 'Tailwind CSS', 'Supabase', 'Calendly', 'Vercel'],
    links: [{ label: 'Visit site', url: 'https://flowtivaagents.vercel.app/', kind: 'site' }],
    image: 'projectImages/flowtiva/home.jpg',
    gallery: [
      { src: 'projectImages/flowtiva/home.jpg', caption: 'Landing page hero with consultation and demo calls to action.' },
      { src: 'projectImages/flowtiva/services.jpg', caption: 'Service cards for the five AI offerings.' },
      { src: 'projectImages/flowtiva/login.jpg', caption: 'Sign-in with Google OAuth or phone-number OTP via Supabase.' },
    ],
    accent: '#7c3aed',
    clientWork: true,
  },
  {
    slug: 'investigation-51',
    title: 'Investigation 51',
    kind: 'First-Person Survival Horror',
    summary:
      'My own RE7-inspired first-person survival horror game. I started it in Unreal Engine 5 during my CUSIT Battle Zone internship and am now continuing development in Unity.',
    overview: [
      'Investigation 51 is my own RE7-inspired first-person survival horror game, currently in active development.',
      'It began in Unreal Engine 5 during my internship at CUSIT Battle Zone. There I built the first-person level and core interaction systems (doors, item pickups), and worked on performance and architecture: untangling tightly coupled Blueprint systems and moving the hot paths to C++.',
      'The game is set in a multi-storey mansion, and the floor plan and exterior elevation references below drive the level layout. Development is now moving to Unity, carrying these systems and the level design across.',
      'The full production workspace lives in Notion, tracking assets, Blender work, material references, Sketchfab sources and to-dos.',
    ],
    highlights: [
      'Interactable door actor (BP_Door): a door mesh with a sphere collision trigger, an Interact event that branches on an IsOpen state, and a Timeline curve driving the door\'s yaw rotation for a smooth open/close swing.',
      'Item pickup actor (BP_PickUpItem) for collectibles in the first-person level.',
      'UE5 phase: hit the 60 FPS target on GTX 1080-class hardware by refactoring tightly coupled Blueprint systems into modular Actor Components, fixing bottlenecks and material overflow errors.',
      'UE5 phase: introduced a hybrid Blueprint/C++ architecture that reduced processing overhead and sped up iteration.',
      'Rebuilt the first-person camera: animation timelines and attachment setups for smoother, more responsive movement.',
      'Level design based on a mansion floor plan and exterior elevation.',
      'Decoupled gameplay dependencies so systems are easier to extend and port to Unity.',
      'Production tracked in Notion: assets, Blender work, material references and to-dos.',
    ],
    role: 'Creator & Gameplay Programmer',
    org: 'Started during the CUSIT Battle Zone internship',
    engine: 'Unreal Engine 5 → Unity',
    engineIcon: 'siUnity',
    period: 'Jun 2026 — Present',
    sortKey: '2026-06',
    status: 'In Development',
    categories: ['Games'],
    tags: ['Unity', 'C#', 'Unreal Engine 5', 'C++', 'Blueprints', 'Survival Horror'],
    links: [
      { label: 'Devlog', url: 'https://www.notion.so/Fading-Echoes-341205e08f9a826980f381413e03d828', kind: 'devlog' },
    ],
    image: 'projectImages/investigation-51/bp-door-event-graph.jpg',
    gallery: [
      {
        src: 'projectImages/investigation-51/bp-door-event-graph.jpg',
        caption: 'BP_Door event graph (UE5): Interact → Branch on IsOpen → Open/Close Door, with the "Open Door Flow" Timeline driving Set Relative Rotation.',
      },
      {
        src: 'projectImages/investigation-51/bp-door-viewport.jpg',
        caption: 'BP_Door in the Blueprint viewport: door mesh plus the sphere collision that triggers the interaction.',
      },
      {
        src: 'projectImages/investigation-51/mansion-floor-plan.jpg',
        caption: 'Mansion floor plan used as the level layout reference.',
      },
      {
        src: 'projectImages/investigation-51/mansion-elevation.jpg',
        caption: 'Exterior elevation reference for the mansion.',
      },
    ],
    accent: '#475569',
  },
  {
    slug: 'ghost-of-yotei-menu',
    title: 'Ghost of Yōtei Main Menu',
    kind: 'UE5 Cinematic Main Menu',
    summary:
      'A fan-made, Ghost of Yōtei-inspired main menu in Unreal Engine 5: a katana planted in a windswept grass field, framed with cine cameras and real-time sky, cloud and fog lighting, with a UMG menu on top.',
    overview: [
      'A fan-made main menu inspired by Ghost of Yōtei, built in Unreal Engine 5. The menu sits over a live 3D shot rather than a static image: a katana planted in a field of grass under a bright, cloudy sky.',
      'I set up a dedicated menu level, framed the shot with cine cameras, lit it with UE5\'s real-time sky system, and built the menu itself from reusable UMG widgets.',
      'Fan project, not affiliated with Sucker Punch Productions or Sony Interactive Entertainment.',
    ],
    highlights: [
      'Dedicated L_Menu level with a Menu Camera and a separate Credits Camera (CineCameraActors, 16:9 digital film filmback) to frame each screen.',
      'Real-time lighting: directional light, sky light, sky atmosphere, volumetric clouds and exponential height fog.',
      'Instanced foliage grass field around the katana for a soft, windswept look.',
      'Menu built from reusable UMG widgets (WBP_MenuUI, WBP_Button, WBP_Text, WBP_Credits): Start Game, Settings, Credits and Quit, with a brush-stroke highlight on the selected option.',
      'Iterated on camera position, lens and composition to land the final shot.',
    ],
    role: 'Solo Developer',
    engine: 'Unreal Engine 5',
    engineIcon: 'siUnrealengine',
    period: 'May 2026',
    sortKey: '2026-05',
    status: 'Completed',
    categories: ['Games'],
    tags: ['Unreal Engine 5', 'UMG', 'Cine Camera', 'Lighting', 'Foliage', 'Main Menu'],
    links: [],
    image: 'projectImages/ghost-of-yotei-menu/main-menu.jpg',
    gallery: [
      { src: 'projectImages/ghost-of-yotei-menu/main-menu.jpg', caption: 'The finished main menu: Start Game, Settings, Credits and Quit over the live katana shot.' },
      { src: 'projectImages/ghost-of-yotei-menu/menu-level-setup.jpg', caption: 'L_Menu level: Menu and Credits cine cameras, sky atmosphere, volumetric clouds, height fog and instanced grass.' },
      { src: 'projectImages/ghost-of-yotei-menu/cine-camera-framing.jpg', caption: 'Framing the menu shot through a CineCameraActor.' },
      { src: 'projectImages/ghost-of-yotei-menu/camera-tweaking.jpg', caption: 'Tweaking camera placement and lens for the final composition.' },
    ],
    accent: '#ca8a04',
  },
  {
    slug: 'sword-in-the-stone',
    title: 'Sword in the Stone',
    kind: 'Blender 3D Scene & Render',
    summary:
      'A Blender 4.1 environment piece: a glowing sword set in stone inside a cave, with volumetric light shafts, a Geometry Nodes lightning effect on the blade, and a composited EEVEE render.',
    overview: [
      'A stylised environment render made in Blender 4.1: a sword set in a stone inside a rocky cave, its blade glowing cyan while shafts of warm light cut through the dust.',
      'The scene was built from a modular rock kit, lit with an HDRI and an emissive exterior light shining through a volume, rendered in EEVEE, and finished in the compositor.',
    ],
    highlights: [
      'Cave arch and ground blocked out from a modular rock kit, with the scene organised into Rendering, Sword, Background, Volume and FX collections.',
      'Lighting: HDRI world plus an emissive exterior light plane shining through a volume to create the god rays.',
      'Geometry Nodes lightning effect running along the blade.',
      'EEVEE look-dev with ambient occlusion, bloom and screen-space reflections.',
      'Compositing with Glare and Color Balance (lift/gamma/gain), using the Filmic view transform with a Very High Contrast look.',
    ],
    role: '3D Artist',
    engine: 'Blender',
    engineIcon: 'siBlender',
    period: 'Aug 2024',
    sortKey: '2024-08',
    status: 'Completed',
    categories: ['3D Art'],
    tags: ['Blender', 'EEVEE', 'Geometry Nodes', 'Lighting', 'Compositing'],
    links: [],
    image: 'projectImages/sword-in-the-stone/final-render.jpg',
    imageFit: 'contain',
    gallery: [
      { src: 'projectImages/sword-in-the-stone/final-render.jpg', caption: 'Final render.' },
      { src: 'projectImages/sword-in-the-stone/rock-arch-layout.jpg', caption: 'Blocking out the cave arch and ground from a modular rock kit.' },
      { src: 'projectImages/sword-in-the-stone/lighting-setup.jpg', caption: 'Lighting setup: an emissive exterior light behind the arch drives the light shafts (render preview on the left).' },
      { src: 'projectImages/sword-in-the-stone/world-hdri-eevee.jpg', caption: 'Look-dev: HDRI world lighting and EEVEE settings (AO, bloom, screen-space reflections).' },
      { src: 'projectImages/sword-in-the-stone/lightning-geometry-nodes.jpg', caption: 'Geometry Nodes lightning effect along the blade.' },
      { src: 'projectImages/sword-in-the-stone/compositing.jpg', caption: 'Compositor: Glare and Color Balance nodes, Filmic with Very High Contrast.' },
    ],
    accent: '#0891b2',
  },
  {
    slug: 'roblox-studio-ui-systems',
    title: 'Studio UI/UX Systems',
    kind: 'Roblox UI/UX',
    summary:
      'Menus, HUDs and interaction flows designed across multiple Roblox titles at Zehn Studio 26.',
    overview: [
      'Alongside Vermilian Mask, I design UI/UX systems across multiple Roblox titles in Zehn Studio 26\'s portfolio, built around Roblox Studio\'s UI framework.',
      'This is client work for the studio, so source and builds aren\'t public.',
    ],
    highlights: [
      'Menus, HUDs and interaction flows tailored to Roblox Studio\'s UI framework.',
      'Improved usability and visual consistency across the studio\'s games.',
    ],
    role: 'UI/UX Designer',
    org: 'Zehn Studio 26',
    engine: 'Roblox Studio',
    engineIcon: 'siRoblox',
    period: 'May 2026 — Present',
    sortKey: '2026-05',
    categories: ['Roblox', 'Work'],
    tags: ['Roblox Studio', 'UI/UX', 'HUD', 'Menus'],
    links: [],
    accent: '#0ea5e9',
    clientWork: true,
  },
  {
    slug: 'courier-management-system',
    title: 'Courier Management System',
    kind: 'Flutter App',
    summary:
      'A full UI/UX redesign of a courier management app, shipped as 6 production-ready Flutter screens in 6 weeks.',
    overview: [
      'During my internship at Dev-Spire Solutions I redesigned the full Courier Management System UI/UX in Figma, using a yellow-themed design system, then implemented it in Flutter.',
    ],
    highlights: [
      '6 production-ready screens shipped in 6 weeks: Home, Contact and Admin Panel dashboards with responsive layouts.',
      'Backed by SQL data management with fast retrieval.',
      'Clean Git workflow on GitHub with the senior developer, tracking every sprint milestone.',
    ],
    role: 'Application Development Intern',
    org: 'Dev-Spire Solutions',
    engine: 'Flutter',
    engineIcon: 'siFlutter',
    period: 'Jul 2025 — Aug 2025',
    sortKey: '2025-07',
    status: 'Shipped',
    categories: ['Apps & Web', 'Work'],
    tags: ['Flutter', 'Dart', 'Figma', 'SQL'],
    links: [],
    accent: '#eab308',
  },
  {
    slug: 'essence',
    title: 'Essence',
    kind: 'Perfume Marketplace · Flutter Web',
    summary:
      'A full-stack fragrance marketplace built in Flutter: perfume impression mapping, a community exchange where users list their own bottles and chat with sellers, and an AI perfume assistant.',
    overview: [
      'Essence is a full-stack fragrance community and marketplace, built with Flutter for the web in a bold, neo-brutalist style.',
      'Every perfume page maps how the scent comes across: top, heart and base notes, main accords by percentage, season and occasion rankings, and user reviews. On the Marketplace Exchange, users upload and list their own perfumes and talk to sellers through real-time buyer-seller chat.',
      'An "ESSENCE BOT" perfume assistant answers fragrance-only questions about notes, longevity, layering, storage and recommendations.',
    ],
    highlights: [
      'Impression mapping on every perfume: top/heart/base notes, main accords percentages, season and occasion rankings.',
      'Marketplace Exchange: users upload and list their own perfumes, with real-time buyer-seller chat and a buyer inbox.',
      'Moderated community: verified sellers, user reviews and verified-buyer badges.',
      'AI perfume assistant (ESSENCE BOT) restricted to fragrance topics, with suggested starter questions.',
      'Firebase Authentication (Google and email/password, password reset) with users synced to Firestore; Supabase for marketplace data.',
      'Neo-brutalist UI with light and dark modes, an ingredient glossary and journal sections.',
    ],
    role: 'Full-Stack Developer',
    engine: 'Flutter Web',
    engineIcon: 'siFlutter',
    period: 'Personal Project',
    sortKey: '2025-01',
    status: 'Live',
    categories: ['Apps & Web'],
    tags: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Supabase'],
    links: [{ label: 'Visit site', url: 'https://scentswapwebsite.vercel.app/', kind: 'site' }],
    image: 'projectImages/essence/sign-in.jpg',
    gallery: [
      { src: 'projectImages/essence/sign-in.jpg', caption: 'Sign-in screen with Google and email/password via Firebase Authentication.' },
      { src: 'projectImages/essence/sign-up.jpg', caption: '"Create Your Vault" registration screen in the neo-brutalist style.' },
      { src: 'projectImages/essence/perfume-assistant.jpg', caption: 'ESSENCE BOT: the fragrance-only AI perfume assistant.' },
    ],
    accent: '#db2777',
  },
];

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = ['All', 'Games', 'Roblox', '3D Art', 'Work', 'Apps & Web'];

export interface Milestone {
  date: string;
  title: string;
  org: string;
  description: string;
  tags: string[];
}

export const MILESTONES: Milestone[] = [
  {
    date: 'Dec 2025 — Present',
    title: 'Advisor to President',
    org: 'YPDC-CUSIT Chapter & Debating Society',
    description:
      'Co-organised 3 major university events (the 150 Years of Quaid-e-Azam Celebration, International Mother\'s Day and Kashmir Day), handling logistics, student coordination, seating and certificates.',
    tags: ['Leadership', 'Events'],
  },
  {
    date: '2026',
    title: 'Black Byt3 Convention',
    org: 'Islamia College, Peshawar',
    description: 'Selected to take part in the Black Byt3 tech convention.',
    tags: ['Tech Event'],
  },
  {
    date: '2026',
    title: 'Azure Web App Deployment Workshop',
    org: 'Microsoft Learn Student Ambassadors',
    description: 'Hands-on workshop on deploying web apps to Microsoft Azure.',
    tags: ['Workshop', 'Cloud'],
  },
  {
    date: '2024 & 2026',
    title: 'Skillathon',
    org: 'City University of Science & IT',
    description: 'Selected for CUSIT\'s Skillathon competition twice.',
    tags: ['Competition'],
  },
  {
    date: '2025',
    title: 'Cyber Fest',
    org: 'University of Peshawar',
    description: 'Selected to take part in Cyber Fest at the University of Peshawar.',
    tags: ['Tech Event'],
  },
];

export const KEYWORDS = [
  'Ayesh Ul Hassan',
  'Odd Studios',
  'Odd Studios founder',
  'Roblox game studio',
  'sudo-ayesh',
  'game developer',
  'gameplay programmer',
  'Unreal Engine 5 developer',
  'UE5 C++',
  'Blueprints',
  'Roblox developer',
  'Roblox VFX artist',
  'Roblox UI/UX',
  'Unity developer',
  'horror game developer',
  'NPC AI',
  'AI Perception',
  'stealth mechanics',
  'Locked In Fear',
  'game developer Pakistan',
  'game developer Peshawar',
  'Roblox game developer for hire',
  'Roblox scripter',
  'Luau',
  'Roblox UI designer',
  'Roblox VFX',
  'Roblox Studio MCP server',
  'FLEX Roblox MCP',
  'FLEX MCP',
  'portfolio',
];

// Answer-first Q&A, shown on the page and emitted as FAQPage structured data.
// Prices and engines come from the data above so the answers can't drift.
const usd = (n: number) => `$${n}`;
const [fullGame, ui, vfx] = SERVICES;

export const FAQS: { q: string; a: string }[] = [
  {
    q: `Who is ${PROFILE.name}?`,
    a: `${PROFILE.name} (${PROFILE.handle}) is the founder of Odd Studios, a Roblox game studio, and a game developer from ${PROFILE.location}, building games in Unreal Engine 5, Roblox Studio and Unity. ${PROFILE.firstName} works as a Junior Roblox Developer at Zehn Studio 26 and shipped Locked In Fear, a UE5 horror-survival game with 500+ wishlists before full release.`,
  },
  {
    q: `Which game engines and languages does ${PROFILE.firstName} work with?`,
    a: 'Unreal Engine 5 with C++ and Blueprints, Roblox Studio with Luau, and Unity with C#. Also Blender for 3D, Figma for UI design, and Flutter for apps.',
  },
  {
    q: `Can I hire ${PROFILE.firstName} for Roblox work?`,
    a: `Yes, through Fiverr: Roblox full games from ${usd(fullGame.priceFrom)} (${fullGame.deliveryDays}-day delivery), UI, GUI and HUD design from ${usd(ui.priceFrom)} (${ui.deliveryDays} days), and anime and combat VFX from ${usd(vfx.priceFrom)} (${vfx.deliveryDays} days). Bigger projects get a fixed-price custom offer.`,
  },
  {
    q: `What has ${PROFILE.firstName} shipped?`,
    a: `Locked In Fear, a UE5 horror-survival game with enemy AI that hears the player\'s real microphone (500+ wishlists), and Vermilian Mask, a live Roblox experience at Zehn Studio 26, as its sole VFX artist and UI/UX owner.`,
  },
  {
    q: 'What is FLEX Roblox MCP?',
    a: `A free, open-source Windows program by ${PROFILE.name} that connects Claude, Cursor, Codex, VS Code and other AI apps to Roblox Studio, so they can edit scripts, build, playtest and take pictures. It is an MCP server written in Rust, with 54 tools.`,
  },
  {
    q: `Is ${PROFILE.firstName} open to studio roles?`,
    a: 'Yes: game studio roles, freelance Roblox work and collaborations, all remote-friendly.',
  },
  {
    q: `Where is ${PROFILE.firstName} based, and in what time zone?`,
    a: `${PROFILE.location} (${PROFILE.timezone}). Works remotely with clients worldwide, in ${PROFILE.languages.map(l => l.name).join(', ')}.`,
  },
];

export function projectsSorted(): Project[] {
  return [...PROJECTS].sort((a, b) => b.sortKey.localeCompare(a.sortKey));
}
