import type { BirthdayBook, BirthdayNote, NoteAttachment } from '../types';

export interface LocalKeepsakeState {
  book: BirthdayBook;
  notes: BirthdayNote[];
  attachmentsByNote: Record<string, NoteAttachment[]>;
}

export const DEFAULT_BOOK: BirthdayBook = {
  id: 'holiday_template',
  ownerId: 'local',
  honoreeName: '',
  headline: 'A Christmas Special',
  subheadline:
    'A customizable holiday keepsake template filled with animated gifts, letters, games, and cozy winter memories.',
  birthdayDate: 'December 25',
  editionTheme: 'doghouse-red',
  isPublicGift: false,
  allowGuestWishes: false,
};

export const DEFAULT_NOTES: BirthdayNote[] = [
  {
    id: 'starter_note_1',
    bookId: 'holiday_template',
    authorId: 'local',
    authorName: 'Your Secret Santa',
    title: 'Welcome to the Holiday Post',
    body: 'This starter note is ready for your own personal message. Open the Customize studio anytime to personalize the recipient name, sender name, mascot name, scratch-off vouchers, and Christmas Eve letter—then share a custom link or export your JSON backup.',
    category: 'toast',
    stamp: 'typewriter',
    isPinned: false,
    attachmentCount: 0,
    createdAtIso: '2026-12-01T12:00:00.000Z',
  },
];
