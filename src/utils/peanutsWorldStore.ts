import type {
  DoghouseKeepsakeItem,
  MailboxLetterItem,
  PicnicObjectItem,
  StoryEventItem,
  TypewriterNoteItem,
  WorldSettings,
} from '../types';
import { COMIC_ASSETS } from '../types';

export interface PeanutsWorldData {
  settings: WorldSettings;
  doghouseItems: DoghouseKeepsakeItem[];
  picnicItems: PicnicObjectItem[];
  mailboxLetters: MailboxLetterItem[];
  typewriterNotes: TypewriterNoteItem[];
  storyEvents: StoryEventItem[];
  hiddenStarterPanelIds: string[];
}

export const DEFAULT_WORLD_SETTINGS: WorldSettings = {
  openingGreeting: 'A cozy little Christmas world wrapped up just for you.',
  musicTitle: 'Winter Evening Waltz',
  musicArtist: 'The Holiday Trio',
  musicUrl: '',
  finalLetterGreeting: 'Merry Christmas,',
  finalLetterBody:
    "Wishing you a calm, bright, and genuinely restful holiday season.\n\nThis time of year moves fast, so consider this little corner of the internet a quiet pause button—filled with small games, warm wishes, and zero to-do lists.\n\nMay the year ahead bring you steady days, good laughter, kind surprises, and plenty of reasons to slow down and enjoy the moment.",
  finalLetterClosing: 'Warmest wishes for Christmas and the year ahead,',
  finalLetterSignature: 'Your Secret Santa',
};

export const DEFAULT_DOGHOUSE_ITEMS: DoghouseKeepsakeItem[] = [
  {
    id: 'dh_lamp',
    label: 'Warm Reading Lamp',
    title: 'Late-Night Reads',
    message:
      'For quiet winter evenings with a warm lamp and zero alarms set for the morning.',
    snoopyLine: 'Best seat in the house.',
    position: { x: 41, y: 35 },
  },
  {
    id: 'dh_frames',
    label: 'Framed Sketches',
    title: 'Wall of Little Moments',
    message:
      'Customize this keepsake slot with a short note about a favorite photo or framed holiday snapshot.',
    snoopyLine: 'Every good wall needs a wreath—and a cheerful frame.',
    position: { x: 50, y: 20 },
  },
  {
    id: 'dh_books',
    label: 'Stack of Books',
    title: 'Shared Stories',
    message:
      'A reminder of all the good books, recommendations, and stories traded over warm mugs.',
    snoopyLine: 'Rule #1: Never skip the cozy chapters.',
    position: { x: 50, y: 42 },
  },
  {
    id: 'dh_piano',
    label: 'Toy Piano',
    title: 'Little Songs & Carols',
    message:
      'Here is to kitchen playlists, winter jazz, and cheerful background tunes all December long.',
    snoopyLine: 'Always room for one more carol.',
    position: { x: 58, y: 42 },
  },
  {
    id: 'dh_cap',
    label: 'Wreath & Stocking',
    title: 'Small Traditions',
    message:
      'Hanging a wreath, sending a card, or putting the kettle on—simple traditions make the season.',
    snoopyLine: 'Stocking hung with care.',
    position: { x: 71, y: 44 },
  },
  {
    id: 'dh_blanket',
    label: 'Patchwork Quilt',
    title: 'The Comfort Corner',
    message:
      'Wishing you plenty of warm blankets, slow mornings, and effortless rest.',
    snoopyLine: 'Certified cozy.',
    position: { x: 41, y: 64 },
  },
  {
    id: 'dh_cookies',
    label: 'Gingerbread Biscuits',
    title: 'Christmas Evening Treats',
    message:
      'Keep a tin of favorite cookies close at hand beside the twinkling tree lights.',
    snoopyLine: 'Keep the jar unlocked just in case. Purely for Santa.',
    position: { x: 30, y: 62 },
  },
];

export const DEFAULT_PICNIC_ITEMS: PicnicObjectItem[] = [
  {
    id: 'pic_basket',
    label: 'Wicker Basket',
    kind: 'basket',
    title: 'Packed With Favourites',
    message:
      'Fill this card with someone’s go-to comfort foods, favorite bakery treats, or seasonal snacks.',
    snoopyLine: 'Checked the basket three times already.',
    position: { x: 70, y: 55 },
  },
  {
    id: 'pic_thermos',
    label: 'Warm Cocoa Thermos',
    kind: 'lemonade',
    title: 'For Snowy December Days',
    message:
      'A red thermos of rich hot cocoa or spiced cider keeps hands toasty under the pines.',
    snoopyLine: 'Warning: may contain a generous number of marshmallows.',
    position: { x: 54, y: 58 },
  },
  {
    id: 'pic_lemonade',
    label: 'Hot Cocoa Mugs',
    kind: 'lemonade',
    title: 'Slow Winter Afternoons',
    message:
      'Here is to unhurried winter afternoons where nobody checks the clock.',
    snoopyLine: 'Needs one more marshmallow and a cinnamon stick.',
    position: { x: 65, y: 69 },
  },
  {
    id: 'pic_sandwiches',
    label: 'Gingerbread Cookies',
    kind: 'sandwiches',
    title: 'Our Usual Treat',
    message:
      'Homemade or store-bought, holiday cookies always taste twice as good shared beside a warm blanket.',
    snoopyLine: 'Cookies are officially an emergency.',
    position: { x: 58, y: 80 },
  },
  {
    id: 'pic_note',
    label: 'Candy Cane',
    kind: 'note',
    title: 'A Cheerful Note',
    message:
      'Swap this placeholder with a favorite shared joke or short winter memory to brighten the scene.',
    snoopyLine: 'P.S. Peek under the folded blanket corner too.',
    position: { x: 48, y: 82 },
  },
  {
    id: 'pic_daisies',
    label: 'Holly Sprig',
    kind: 'daisies',
    title: 'A Little Winter Note',
    message:
      'Sending warm wishes for comfort, laughter, and bright days throughout the winter season.',
    snoopyLine: 'The red berries match the scarf.',
    position: { x: 78, y: 78 },
  },
];

export const DEFAULT_MAILBOX_LETTERS: MailboxLetterItem[] = [
  {
    id: 'starter_mail_1',
    title: 'A little Christmas note',
    authorName: 'From Your Secret Santa',
    body: 'Merry Christmas! Wishing you a day that feels calm, warm, and unhurried—from the first mug of cocoa to the quiet evening lights.',
  },
  {
    id: 'starter_mail_2',
    title: 'Three wishes for the season',
    authorName: 'From the Holiday Post',
    body: '1. Slow mornings where nowhere urgent needs you.\n2. Warm meals and easy laughter with good company.\n3. Small bright surprises right when you least expect them.',
  },
  {
    id: 'starter_mail_3',
    title: 'Open when you need a break',
    authorName: 'From the Cabin Desk',
    body: 'Official Neighborhood Notice:\n\nOn busy days, you are legally entitled to one cozy blanket, zero guilt, an extra dessert, and ten quiet minutes away from your notifications.',
  },
  {
    id: 'starter_mail_4',
    title: 'A quick toast to the year',
    authorName: 'Holiday Post',
    body: 'Here is to everything you navigated this year—the big milestones and the quiet wins nobody else noticed. Wishing you a bright start to the next chapter.',
  },
  {
    id: 'starter_mail_5',
    title: 'How to make this yours',
    authorName: 'Template Tip',
    body: 'Explore the mailbox, snow globe, scratch-off vouchers, mini-games, dress-up room, and celebration room—then click Customize anytime to personalize and share your own copy.',
  },
  {
    id: 'dec_01',
    unlockDate: '2026-12-01',
    dayLabel: 'Dec 1',
    sealColor: '#2F6B3B',
    title: '24 days to go: Welcome to December',
    authorName: 'Holiday Post',
    body: 'A fresh month is here! The Red Mailbox is stocked with 25 short seasonal notes—one small lift for every day leading up to December 25.',
  },
  {
    id: 'dec_02',
    unlockDate: '2026-12-02',
    dayLabel: 'Dec 2',
    sealColor: '#D93829',
    title: '23 days to go: First warm mug',
    authorName: 'Holiday Post',
    body: 'Today’s tiny assignment: make a warm drink you look forward to and sit down long enough to enjoy the first five sips.',
  },
  {
    id: 'dec_03',
    unlockDate: '2026-12-03',
    dayLabel: 'Dec 3',
    sealColor: '#C98A1C',
    title: '22 days to go: A small compliment',
    authorName: 'Holiday Post',
    body: 'Send one genuine thank-you or compliment to someone who made your week a little easier. It takes thirty seconds and lifts two days at once.',
  },
  {
    id: 'dec_04',
    unlockDate: '2026-12-04',
    dayLabel: 'Dec 4',
    sealColor: '#2F6B3B',
    title: '21 days to go: Playlist refresh',
    authorName: 'Holiday Post',
    body: 'Queue up one song that always resets your mood—holiday classic or not—and let it play all the way through.',
  },
  {
    id: 'dec_05',
    unlockDate: '2026-12-05',
    dayLabel: 'Dec 5',
    sealColor: '#D93829',
    title: '20 days to go: Notice the lights',
    authorName: 'Holiday Post',
    body: 'Take a five-minute walk around sunset this week and spot the best window lights or wreath on the block.',
  },
  {
    id: 'dec_06',
    unlockDate: '2026-12-06',
    dayLabel: 'Dec 6',
    sealColor: '#C98A1C',
    title: '19 days to go: Clear one corner',
    authorName: 'Holiday Post',
    body: 'Tidy just one small surface—a desk corner, nightstand, or bag—and enjoy how instantly quieter the room feels.',
  },
  {
    id: 'dec_07',
    unlockDate: '2026-12-07',
    dayLabel: 'Dec 7',
    sealColor: '#2F6B3B',
    title: '18 days to go: Sweater weather check',
    authorName: 'Holiday Post',
    body: 'Peak cozy season is officially open. Thick socks, soft knitwear, and early evening lamps are strongly endorsed.',
  },
  {
    id: 'dec_08',
    unlockDate: '2026-12-08',
    dayLabel: 'Dec 8',
    sealColor: '#D93829',
    title: '17 days to go: Favorite meal night',
    authorName: 'Holiday Post',
    body: 'Skip the overcomplicated plan and make—or order—your absolute favorite comfort meal with zero guilt.',
  },
  {
    id: 'dec_09',
    unlockDate: '2026-12-09',
    dayLabel: 'Dec 9',
    sealColor: '#C98A1C',
    title: '16 days to go: Save a good photo',
    authorName: 'Holiday Post',
    body: 'Scroll back a few months and favorite one photo that still makes you smile every time you catch it.',
  },
  {
    id: 'dec_10',
    unlockDate: '2026-12-10',
    dayLabel: 'Dec 10',
    sealColor: '#2F6B3B',
    title: '15 days to go: Three good things',
    authorName: 'Holiday Post',
    body: 'Jot down three ordinary things from this week that went quietly right. Good perspective always travels light.',
  },
  {
    id: 'dec_11',
    unlockDate: '2026-12-11',
    dayLabel: 'Dec 11',
    sealColor: '#D93829',
    title: '14 days to go: Halfway there',
    authorName: 'Holiday Post',
    body: 'Two weeks left until Christmas Day! Reward yourself today with an extra cookie or a slower lunch break.',
  },
  {
    id: 'dec_12',
    unlockDate: '2026-12-12',
    dayLabel: 'Dec 12',
    sealColor: '#C98A1C',
    title: '13 days to go: Share a story',
    authorName: 'Holiday Post',
    body: 'Ask a friend or family member about their funniest holiday memory—you will probably hear one you never knew.',
  },
  {
    id: 'dec_13',
    unlockDate: '2026-12-13',
    dayLabel: 'Dec 13',
    sealColor: '#2F6B3B',
    title: '12 days to go: Quiet evening rule',
    authorName: 'Holiday Post',
    body: 'Pick one night this week to dim the overhead lights, switch on a lamp or candle, and do absolutely nothing urgent.',
  },
  {
    id: 'dec_14',
    unlockDate: '2026-12-14',
    dayLabel: 'Dec 14',
    sealColor: '#D93829',
    title: '11 days to go: Bakery detour',
    authorName: 'Holiday Post',
    body: 'Gingerbread, cinnamon roll, shortbread, or mince pie—whatever counts as seasonal in your neighborhood deserves a taste test.',
  },
  {
    id: 'dec_15',
    unlockDate: '2026-12-15',
    dayLabel: 'Dec 15',
    sealColor: '#C98A1C',
    title: '10 days to go: Handwritten note',
    authorName: 'Holiday Post',
    body: 'Write two lines on a real card or sticky note for someone you appreciate. Small ink carries a long way.',
  },
  {
    id: 'dec_16',
    unlockDate: '2026-12-16',
    dayLabel: 'Dec 16',
    sealColor: '#2F6B3B',
    title: '9 days to go: Revisit a classic',
    authorName: 'Holiday Post',
    body: 'Cue up a childhood holiday movie, cartoon special, or chapter from a well-loved book tonight.',
  },
  {
    id: 'dec_17',
    unlockDate: '2026-12-17',
    dayLabel: 'Dec 17',
    sealColor: '#D93829',
    title: '8 days to go: Look forward',
    authorName: 'Holiday Post',
    body: 'Name one simple thing you are genuinely excited to try, visit, or finish early in the new year.',
  },
  {
    id: 'dec_18',
    unlockDate: '2026-12-18',
    dayLabel: 'Dec 18',
    sealColor: '#C98A1C',
    title: '7 days to go: One week left',
    authorName: 'Holiday Post',
    body: 'Seven sleeps until December 25. Take a deep breath—you do not have to do everything to have a wonderful holiday.',
  },
  {
    id: 'dec_19',
    unlockDate: '2026-12-19',
    dayLabel: 'Dec 19',
    sealColor: '#2F6B3B',
    title: '6 days to go: Unscheduled hour',
    authorName: 'Holiday Post',
    body: 'Block off one guilt-free hour this weekend purely for whatever hobby, game, or rest you keep postponing.',
  },
  {
    id: 'dec_20',
    unlockDate: '2026-12-20',
    dayLabel: 'Dec 20',
    sealColor: '#D93829',
    title: '5 days to go: Warm soundscapes',
    authorName: 'Holiday Post',
    body: 'Open a crack of crisp winter air, wrap up warm, and listen to the neighborhood slow down for the evening.',
  },
  {
    id: 'dec_21',
    unlockDate: '2026-12-21',
    dayLabel: 'Dec 21',
    sealColor: '#C98A1C',
    title: '4 days to go: Shortest day',
    authorName: 'Holiday Post',
    body: 'Winter Solstice note: after tonight, the days gently grow brighter one minute at a time. Celebrate with something sweet.',
  },
  {
    id: 'dec_22',
    unlockDate: '2026-12-22',
    dayLabel: 'Dec 22',
    sealColor: '#2F6B3B',
    title: '3 days to go: Wrapping table',
    authorName: 'Holiday Post',
    body: 'Brown kraft paper, twine, and a sprig of pine always look timeless—even if the tape goes a little sideways.',
  },
  {
    id: 'dec_23',
    unlockDate: '2026-12-23',
    dayLabel: 'Dec 23',
    sealColor: '#D93829',
    title: '2 days to go: Little traditions',
    authorName: 'Holiday Post',
    body: 'Whether big or quiet, the best holiday traditions are simply the small rituals you feel glad to repeat.',
  },
  {
    id: 'dec_24',
    unlockDate: '2026-12-24',
    dayLabel: 'Dec 24',
    sealColor: '#2F6B3B',
    title: 'Christmas Eve: Warm lights',
    authorName: 'Holiday Post',
    body: 'Tonight feels soft and slow. Pour something cozy, let the evening stretch out, and open the sealed Holiday Eve letter whenever you are ready.',
  },
  {
    id: 'dec_25',
    unlockDate: '2026-12-25',
    dayLabel: 'Dec 25',
    sealColor: '#D93829',
    title: 'Merry Christmas! (Dec 25)',
    authorName: 'From Your Secret Santa',
    body: 'Merry Christmas!\n\nYou made it to the very last envelope in the stack. Wishing you a warm, bright day filled with good food, easy laughs, and steady cheer.',
  },
];

export const DEFAULT_TYPEWRITER_NOTES: TypewriterNoteItem[] = [
  {
    id: 'starter_tw_1',
    title: 'It was a bright and snowy Christmas morning...',
    body: 'Our holiday pup adjusted his scarf, tapped the typewriter keys twice, and decided today called for warm cocoa and zero hurried plans.',
  },
  {
    id: 'starter_tw_2',
    title: 'Chapter Two: Reasons To Celebrate',
    body: 'According to the Holiday Post ledger, late December is officially reserved for good company, favorite meals, and unscheduled afternoons.',
  },
  {
    id: 'starter_tw_3',
    title: 'A Short Postscript from the Typewriter',
    body: 'Some people make every room noticeably warmer simply by showing up. Thank you for being one of those rare people.',
  },
  {
    id: 'starter_tw_4',
    title: 'Field Notes: Late December Edition',
    body: 'Dispatch #4: Cocoa levels are steady, spirits are bright, and the Red Mailbox is stocked with 25 daily notes leading to December 25.',
  },
  {
    id: 'starter_tw_5',
    title: 'Three Small Wishes for the New Year',
    body: '1. Slow mornings where the blanket feels extra warm.\n2. Easy laughter over small everyday moments.\n3. Steady momentum on every goal you care about.',
  },
  {
    id: 'starter_tw_6',
    title: 'The Holiday Post Promise',
    body: 'Replace this note anytime to leave a personal postscript, toast, or favorite holiday quote.',
  },
];

export const DEFAULT_STORY_EVENTS: StoryEventItem[] = [
  {
    id: 'story_1',
    dateLabel: 'Chapter 1',
    title: 'First Chapter of the Year',
    location: 'Add your place',
    body: 'Swap this starter card with a favorite early-year memory—a trip, milestone, celebration, or sunny afternoon.',
    imageUrl: COMIC_ASSETS.holdingFlowers,
    accentColor: '#D93829',
    snoopyNote: 'Editable inside the timeline scene.',
  },
  {
    id: 'story_2',
    dateLabel: 'Chapter 2',
    title: 'A Quiet Favorite Afternoon',
    location: 'Anywhere cozy',
    body: 'Some of the best days are the unhurried ones with no big itinerary. Add your own story here anytime.',
    imageUrl: COMIC_ASSETS.openingSleepy,
    accentColor: '#C98A1C',
    snoopyNote: 'Simple moments stay the longest.',
  },
  {
    id: 'story_3',
    dateLabel: 'Chapter 3',
    title: 'An Unforgettable Memory',
    location: 'Write the setting',
    body: 'Use this card for a shared memory, celebration, or funny detour worth remembering every winter.',
    imageUrl: COMIC_ASSETS.peanutsPicnic,
    accentColor: '#2F6B3B',
    snoopyNote: 'Keep the good stories close.',
  },
  {
    id: 'story_4',
    dateLabel: 'Chapter 4',
    title: 'Soundtrack of the Season',
    location: 'Favorite hangout',
    body: 'Add the song, concert, or late-afternoon drive that sums up this year’s best stretch of memories.',
    imageUrl: COMIC_ASSETS.peanutsMusic,
    accentColor: '#D93829',
    snoopyNote: 'Always worth one more replay.',
  },
  {
    id: 'story_5',
    dateLabel: 'December 25',
    title: 'Holiday Highlight',
    location: 'Home for the season',
    body: 'A closing toast to the people, laughs, and traditions that made the end of the year shine.',
    imageUrl: COMIC_ASSETS.peanutsPartyRoom,
    accentColor: '#C98A1C',
    snoopyNote: 'Wishing you a joyful holiday!',
  },
  {
    id: 'story_6',
    dateLabel: 'Next Year',
    title: 'What Comes Next',
    location: 'Ahead on the calendar',
    body: 'Leave a note about the plans, adventures, or simple traditions you are looking forward to next.',
    imageUrl: COMIC_ASSETS.peanutsSunset,
    accentColor: '#2F6B3B',
    snoopyNote: 'To many bright seasons ahead.',
  },
];

export const STARTER_ENVELOPES = DEFAULT_MAILBOX_LETTERS;
export const STARTER_TYPEWRITER_NOTES = DEFAULT_TYPEWRITER_NOTES;

export function getDefaultWorldData(): PeanutsWorldData {
  return {
    settings: DEFAULT_WORLD_SETTINGS,
    doghouseItems: DEFAULT_DOGHOUSE_ITEMS,
    picnicItems: DEFAULT_PICNIC_ITEMS,
    mailboxLetters: DEFAULT_MAILBOX_LETTERS,
    typewriterNotes: DEFAULT_TYPEWRITER_NOTES,
    storyEvents: DEFAULT_STORY_EVENTS,
    hiddenStarterPanelIds: [],
  };
}

export function loadWorldData(bookId: string): PeanutsWorldData {
  try {
    const raw = window.localStorage.getItem(`holiday_world_v2_${bookId}`);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PeanutsWorldData>;
      return {
        settings: { ...DEFAULT_WORLD_SETTINGS, ...(parsed.settings || {}) },
        doghouseItems: parsed.doghouseItems?.length ? parsed.doghouseItems : DEFAULT_DOGHOUSE_ITEMS,
        picnicItems: parsed.picnicItems?.length ? parsed.picnicItems : DEFAULT_PICNIC_ITEMS,
        mailboxLetters: parsed.mailboxLetters?.length ? parsed.mailboxLetters : DEFAULT_MAILBOX_LETTERS,
        typewriterNotes: parsed.typewriterNotes?.length ? parsed.typewriterNotes : DEFAULT_TYPEWRITER_NOTES,
        storyEvents: parsed.storyEvents?.length ? parsed.storyEvents : DEFAULT_STORY_EVENTS,
        hiddenStarterPanelIds: Array.isArray(parsed.hiddenStarterPanelIds) ? parsed.hiddenStarterPanelIds : [],
      };
    }
  } catch {
    // ignore
  }
  return getDefaultWorldData();
}

export function saveWorldData(bookId: string, data: PeanutsWorldData): void {
  try {
    window.localStorage.setItem(`holiday_world_v2_${bookId}`, JSON.stringify(data));
  } catch {
    // ignore
  }
}
