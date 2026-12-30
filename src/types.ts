import pupEveLanternImg from './assets/images/pup_eve_lantern.webp';
import pupGiftJoyImg from './assets/images/pup_gift_joy.webp';
import pupPlaybowImg from './assets/images/pup_playbow.webp';
import pupPuppyeyesImg from './assets/images/pup_puppyeyes.webp';
import pupSnowglobeImg from './assets/images/pup_snowglobe.webp';
import pupStarryImg from './assets/images/pup_starry.webp';
import pupTicketsImg from './assets/images/pup_tickets.webp';
import pupTreatsImg from './assets/images/pup_treats.webp';
import sceneMusicRecordImg from './assets/images/pup_music_record_1798643344762.jpg';
import stampFlyingAceImg from './assets/images/pup_stamp_aviator_1798643345760.jpg';
import stampSuppertimeImg from './assets/images/pup_stamp_celebration_1798643345952.jpg';
import stampTypewriterImg from './assets/images/pup_stamp_typewriter_1798643346425.jpg';

export type EditionTheme =
  | 'doghouse-red'
  | 'typewriter'
  | 'flying-ace'
  | 'party-suppertime';

export type ThemeAccent =
  | 'classic-red'
  | 'pine-green'
  | 'midnight-blue'
  | 'warm-gold';

export type NoteCategory = 'letter' | 'memory' | 'comic' | 'toast';
export type NoteStamp = 'doghouse' | 'typewriter' | 'flying-ace' | 'suppertime';
export type AttachmentKind = 'image' | 'doodle' | 'file' | 'link';

export type SceneId =
  | 'opening'
  | 'neighbourhood'
  | 'doghouse'
  | 'mailbox'
  | 'comic'
  | 'picnic'
  | 'typewriter'
  | 'music'
  | 'celebration'
  | 'dressup'
  | 'football'
  | 'story'
  | 'stairwell'
  | 'snowglobe'
  | 'tickets'
  | 'treats'
  | 'starry'
  | 'final-letter';

export interface BirthdayBook {
  id: string;
  ownerId: string;
  honoreeName: string;
  headline: string;
  subheadline: string;
  birthdayDate: string;
  editionTheme: EditionTheme;
  isPublicGift: boolean;
  allowGuestWishes: boolean;
}

export interface BirthdayNote {
  id: string;
  bookId: string;
  authorId: string;
  authorName: string;
  title: string;
  body: string;
  category: NoteCategory;
  stamp: NoteStamp;
  isPinned: boolean;
  attachmentCount: number;
  createdAtIso?: string;
}

export interface NoteAttachment {
  id: string;
  bookId: string;
  noteId: string;
  authorId: string;
  kind: AttachmentKind;
  name: string;
  mimeType: string;
  sizeBytes: number;
  dataUrl: string;
  externalUrl: string;
  caption: string;
}

export interface DraftAttachment {
  tempId: string;
  kind: AttachmentKind;
  name: string;
  mimeType: string;
  sizeBytes: number;
  dataUrl: string;
  externalUrl: string;
  caption: string;
}

export interface DoghouseKeepsakeItem {
  id: string;
  label: string;
  title: string;
  message: string;
  snoopyLine: string;
  position: { x: number; y: number };
}

export interface PicnicObjectItem {
  id: string;
  label: string;
  kind: 'basket' | 'sandwiches' | 'lemonade' | 'daisies' | 'note';
  title: string;
  message: string;
  snoopyLine: string;
  position: { x: number; y: number };
}

export interface MailboxLetterItem {
  id: string;
  title: string;
  body: string;
  authorName: string;
  unlockDate?: string;
  dayLabel?: string;
  sealColor?: string;
}

export interface SecretTidbit {
  id: string;
  scene: SceneId;
  kicker: string;
  title: string;
  body: string;
  footnote: string;
}

export interface TypewriterNoteItem {
  id: string;
  title: string;
  body: string;
}

export interface StoryEventItem {
  id: string;
  dateLabel: string;
  title: string;
  location?: string;
  body: string;
  imageUrl: string;
  accentColor: string;
  snoopyNote?: string;
}

export interface WorldSettings {
  openingGreeting: string;
  musicTitle: string;
  musicArtist: string;
  musicUrl: string;
  finalLetterGreeting: string;
  finalLetterBody: string;
  finalLetterClosing: string;
  finalLetterSignature: string;
}

export interface ScratchVoucherItem {
  id: string;
  number: string;
  title: string;
  perk: string;
  finePrint: string;
  accent: string;
}

export interface HolidayTemplateMeta {
  title: string;
  recipientName: string;
  senderName: string;
  mascotName: string;
  dateLabel: string;
  themeAccent: ThemeAccent;
}

export const COMIC_ASSETS = {
  doghouse: pupPlaybowImg,
  figoSad: pupPuppyeyesImg,
  figoSnowglobe: pupSnowglobeImg,
  figoTickets: pupTicketsImg,
  figoTreats: pupTreatsImg,
  figoStarry: pupStarryImg,
  typewriter: stampTypewriterImg,
  'flying-ace': stampFlyingAceImg,
  suppertime: stampSuppertimeImg,
  openingSleepy: pupPuppyeyesImg,
  midnightChristmas: pupEveLanternImg,
  openingGift: pupGiftJoyImg,
  holdingCamera: pupPlaybowImg,
  holdingFlowers: pupPlaybowImg,
  holdingMusic: pupSnowglobeImg,
  peanutsMailbox: pupTicketsImg,
  peanutsPicnic: pupTreatsImg,
  peanutsMusic: sceneMusicRecordImg,
  peanutsSunset: pupEveLanternImg,
  peanutsDoghouseCozy: pupSnowglobeImg,
  peanutsPartyRoom: pupGiftJoyImg,
  peanutsStairwell: pupSnowglobeImg,
  birthdayCandlesOut: pupStarryImg,
} as const;

export const EDITION_THEME_META: Record<
  EditionTheme,
  { label: string; image: string; caption: string }
> = {
  'doghouse-red': {
    label: 'Christmas Tree Edition',
    image: COMIC_ASSETS.doghouse,
    caption: 'A snowy Christmas keepsake template with our illustrated holiday pup.',
  },
  typewriter: {
    label: 'The Holiday Letter',
    image: COMIC_ASSETS.peanutsSunset,
    caption: 'Typing out a warm Christmas Eve note beside the lantern.',
  },
  'flying-ace': {
    label: 'Snowy Mail Delivery',
    image: COMIC_ASSETS.peanutsMailbox,
    caption: 'Carrying warm holiday wishes straight to the red mailbox.',
  },
  'party-suppertime': {
    label: 'Cocoa & Gifts',
    image: COMIC_ASSETS.peanutsPartyRoom,
    caption: 'Cookies, glowing lights, and freshly wrapped presents.',
  },
};

export const STAMP_META: Record<NoteStamp, { label: string; image: string }> = {
  doghouse: {
    label: 'Cabin Roof',
    image: COMIC_ASSETS.doghouse,
  },
  typewriter: {
    label: 'Typewriter',
    image: COMIC_ASSETS.typewriter,
  },
  'flying-ace': {
    label: 'Holiday Aviator',
    image: COMIC_ASSETS['flying-ace'],
  },
  suppertime: {
    label: 'Happy Dance',
    image: COMIC_ASSETS.suppertime,
  },
};

export const CATEGORY_LABELS: Record<NoteCategory, string> = {
  letter: 'Mailbox Letter',
  memory: 'Memory Card',
  comic: 'Comic Panel',
  toast: 'Typewriter Note',
};

export const THEME_OPTIONS: Array<{
  id: ThemeAccent;
  label: string;
  swatch: string;
}> = [
  { id: 'classic-red', label: 'Holly Red', swatch: '#D93829' },
  { id: 'pine-green', label: 'Pine Green', swatch: '#2F6B3B' },
  { id: 'midnight-blue', label: 'Winter Navy', swatch: '#233B52' },
  { id: 'warm-gold', label: 'Candle Gold', swatch: '#B68018' },
];
