import type { SceneId, SecretTidbit } from '../types';

const STORAGE_KEY = 'holiday_special_secrets_v2';
const OPENED_MAIL_KEY = 'holiday_special_opened_mail_v2';
const VISITED_SCENES_KEY = 'holiday_special_visited_scenes_v2';

export interface SecretMeta extends SecretTidbit {
  riddle: string;
  interaction: 'shake' | 'pry' | 'flip' | 'scratch' | 'tap' | 'standard';
}

export const SECRET_TIDBITS: SecretMeta[] = [
  {
    id: 'secret_bird_click',
    scene: 'opening',
    kicker: 'Secret Tidbit 1 of 8 · Welcome Door',
    title: 'A Friendly First Greeting',
    riddle: 'Give our holiday pup three cheerful taps on the opening card before stepping inside.',
    interaction: 'tap',
    body: 'Stopping to say hello at the doorstep unlocks the very first hidden note! Swap this text in the template to hide a secret clue or warm inside joke.',
    footnote: 'Found at the snowy doorstep.',
  },
  {
    id: 'secret_holly_note',
    scene: 'neighbourhood',
    kicker: 'Secret Tidbit 2 of 8 · Gift Table',
    title: 'Tucked Beneath the Holly',
    riddle: 'Look for a quiet holly sprig resting in the bottom-right corner of the gift table.',
    interaction: 'shake',
    body: 'Slipped gently behind the holly ribbon is an extra pinch of holiday cheer. Wishing you a calm, bright, and genuinely restful season.',
    footnote: 'Postmarked under the mistletoe branch.',
  },
  {
    id: 'secret_doghouse_blueprint',
    scene: 'doghouse',
    kicker: 'Secret Tidbit 3 of 8 · Cabin Floorplan',
    title: 'Bigger on the Inside',
    riddle: 'Down in the lower-left shadow of the cabin floor, a wooden plank doesn’t sit quite flat.',
    interaction: 'pry',
    body: 'Ever wonder how a tiny red cabin fits a twinkling tree, framed sketches, books, and warm mugs? Good company always makes small places feel spacious.',
    footnote: 'Filed under: Small Cabin Mysteries.',
  },
  {
    id: 'secret_mailbox_log',
    scene: 'mailbox',
    kicker: 'Secret Tidbit 4 of 8 · Sorting Desk',
    title: 'Secret Sorting Log',
    riddle: 'Flip the little red flag beside the snowy mailbox until the courier checks the slot.',
    interaction: 'flip',
    body: '"All 25 December envelopes—from Dec 1 right up to Christmas Day—have been stamped twice with holly ink and kept dry from drifting snow."',
    footnote: 'Stamped: Holiday Post Sorting Desk.',
  },
  {
    id: 'secret_comic_zero',
    scene: 'comic',
    kicker: 'Secret Tidbit 5 of 8 · Archive Drawer',
    title: 'Lost Panel #0: Before the Strip Began',
    riddle: 'A bent corner at the bottom of the holiday strip begs to be scratched clean.',
    interaction: 'scratch',
    body: 'In the very first sketch of this holiday strip, there wasn’t even a plot yet—just warm lights, cozy sweaters, and a good laugh waiting to happen.',
    footnote: 'Editor’s note: Keep the holiday edition running.',
  },
  {
    id: 'secret_picnic_treaty',
    scene: 'picnic',
    kicker: 'Secret Tidbit 6 of 8 · Under the Blanket',
    title: 'The Official Gingerbread Treaty',
    riddle: 'Check the folded dog-ear corner resting on the snowy cocoa blanket frame.',
    interaction: 'pry',
    body: 'Article 1: Fresh gingerbread cookies taste twice as good outdoors.\nArticle 2: Blanket burritos count as official winter plans.\nArticle 3: Extra marshmallows are strongly encouraged.',
    footnote: 'Co-signed on a slightly cocoa-stained napkin.',
  },
  {
    id: 'secret_typewriter_draft',
    scene: 'typewriter',
    kicker: 'Secret Tidbit 7 of 8 · Waste Basket',
    title: 'Rejected First Draft',
    riddle: 'A crumpled ball sits beside the typing sheet—smooth it flat, or try typing “WINTER” or “CHEER”.',
    interaction: 'pry',
    body: '"It was a dark and snowy Christmas Eve…"\n\n—Crossed out three times in favor of warm lights, good cocoa, and zero plot twists.',
    footnote: 'Salvaged from beneath the typewriter ribbon.',
  },
  {
    id: 'secret_music_liner',
    scene: 'music',
    kicker: 'Secret Tidbit 8 of 8 · Sleeve Pocket',
    title: 'Hidden Side-B Liner Notes',
    riddle: 'Tap the very center of the vinyl record three times to flip it over.',
    interaction: 'flip',
    body: 'Printed on the back side of the record sleeve: "Set your favorite holiday song link inside the Customize studio so visitors hear the exact soundtrack you picked."',
    footnote: 'Pressed on warm holiday memories · 33⅓ RPM.',
  },
];

export const SUNSET_STAR_SECRET: SecretMeta = {
  id: 'secret_sunset_stars',
  scene: 'final-letter',
  kicker: 'Hidden Winter Constellation',
  title: 'A Wish Drawn in the Sky',
  riddle: 'Connect all five glowing stars above the cabin.',
  interaction: 'flip',
  body: 'You connected every last star in the evening sky! May the year ahead bring steady calm, honest laughter, and bright days around every corner.',
  footnote: 'Sealed beneath a snowy sky · Bonus discovery.',
};

export const PARTY_ROOM_SECRET: SecretMeta = {
  id: 'secret_party_hat',
  scene: 'celebration',
  kicker: 'Bonus Holiday Secret · Living Room',
  title: 'The Midnight Cookie Rule',
  riddle: 'Tap the framed portrait beside the glowing Christmas tree three times.',
  interaction: 'scratch',
  body: 'Official Holiday Fine Print:\n\n1. Warm gingerbread cookies count as breakfast on December 25th.\n2. You always get the extra frosted slice.\n3. Cozy socks are mandatory.',
  footnote: 'Stamped in peppermint icing · Valid all winter long.',
};

export const STAIRWELL_SECRET: SecretMeta = {
  id: 'secret_stairwell_note',
  scene: 'stairwell',
  kicker: 'Bonus Secret',
  title: 'Hidden Note',
  riddle: 'Peek along the corner edge.',
  interaction: 'pry',
  body: 'Replace this bonus secret note with any memory, clue, or shout-out you like.',
  footnote: 'Holiday Post bonus edition.',
};

export const ALL_SECRETS_BONUS_TIDBIT: SecretMeta = {
  id: 'secret_all_found',
  scene: 'neighbourhood',
  kicker: 'Grand Holiday Postmark · 8 of 8 Found',
  title: 'You Found Every Secret in Town!',
  riddle: '',
  interaction: 'scratch',
  body: 'Official Holiday Post Commendation:\n\nYou greeted our pup at the door, shook loose the holly note, pried up the floorboard, flipped the mailbox flag, scratched off Lost Panel #0, lifted the cocoa blanket, smoothed out the crumpled draft, and flipped the vinyl sleeve!\n\nCustomize this bonus card to hide a real gift code, dinner plan, or personal note.',
  footnote: 'Awarded with unlimited refills · No expiration date.',
};

export function loadDiscoveredSecrets(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveDiscoveredSecret(id: string): string[] {
  const current = loadDiscoveredSecrets();
  if (current.includes(id)) return current;
  const next = [...current, id];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function loadOpenedMailIds(): string[] {
  try {
    const raw = window.localStorage.getItem(OPENED_MAIL_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function markMailOpened(id: string): string[] {
  const current = loadOpenedMailIds();
  if (current.includes(id)) return current;
  const next = [...current, id];
  try {
    window.localStorage.setItem(OPENED_MAIL_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function loadVisitedScenes(): SceneId[] {
  try {
    const raw = window.localStorage.getItem(VISITED_SCENES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SceneId[]) : [];
  } catch {
    return [];
  }
}

export function markSceneVisited(scene: SceneId): SceneId[] {
  const current = loadVisitedScenes();
  if (current.includes(scene)) return current;
  const next = [...current, scene];
  try {
    window.localStorage.setItem(VISITED_SCENES_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}
