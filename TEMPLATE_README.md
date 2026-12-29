# A Christmas Special — Reusable Template

A self-contained, local-first interactive Christmas keepsake template. Personal names, private memories, inside jokes, backup JSON dumps, and external Firebase configuration from the original project have been removed.

## Quick Customization Options

1. **In-App Template Studio**: Click **Customize** in the app header to edit the title, recipient/sender/mascot names, color accent, four scratch-off vouchers, holiday eve letter, snow globe messages, and music link.
   - Changes auto-save to browser `localStorage`.
   - Use **Share & JSON → Copy Link** to generate a zero-backend `#gift=...` URL for a recipient.
   - Use **Export JSON / Import JSON** to save or load full template snapshots.
2. **Edit Source Defaults**: Open `src/data/defaultTemplate.ts` to permanently customize starter copy, all 25 December countdown letters, story timeline chapters, cabin/cocoa hotspots, and typewriter drafts.

## Dynamic Placeholders

Use these tokens anywhere in template copy:

- `{recipient}` — Recipient name (falls back to `"friend"`)
- `{sender}` — Sender name
- `{mascot}` — Illustrated pup mascot name (default: `"Barnaby"`)

## Replacing Illustrations

Swap any `.webp` file inside `src/assets/images/` keeping the same filename (or update imports in `src/types.ts`).
