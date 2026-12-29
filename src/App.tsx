import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { AmbientOverlay } from './components/AmbientOverlay';
import { CelebrationRoomScene } from './components/CelebrationRoomScene';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { DoghouseScene } from './components/DoghouseScene';
import { FinalLetterScene } from './components/FinalLetterScene';
import { FriendshipComicScene } from './components/FriendshipComicScene';
import { LightboxModal } from './components/LightboxModal';
import { MailboxScene } from './components/MailboxScene';
import { MusicCornerScene } from './components/MusicCornerScene';
import { NeighbourhoodMap } from './components/NeighbourhoodMap';
import { OpeningScene } from './components/OpeningScene';
import { OurStoryScene } from './components/OurStoryScene';
import { PicnicScene } from './components/PicnicScene';
import { RiddleLedgerModal } from './components/RiddleLedgerModal';
import { ScratchTicketsScene } from './components/ScratchTicketsScene';
import { SecretTidbitModal } from './components/SecretTidbitModal';
import { SnoopyDressUpScene } from './components/SnoopyDressUpScene';
import { SnoopyFootballScene } from './components/SnoopyFootballScene';
import { SnowGlobeScene } from './components/SnowGlobeScene';
import { StarWishScene } from './components/StarWishScene';
import {
  DEFAULT_VOUCHERS,
  type FullTemplateBundle,
  parseTemplateShareHash,
  TemplateStudioModal,
} from './components/TemplateStudioModal';
import { TreatCatchGameScene } from './components/TreatCatchGameScene';
import { TypewriterScene } from './components/TypewriterScene';
import type {
  NoteAttachment,
  SceneId,
  ThemeAccent,
} from './types';
import {
  ALL_SECRETS_BONUS_TIDBIT,
  loadDiscoveredSecrets,
  loadOpenedMailIds,
  markMailOpened,
  PARTY_ROOM_SECRET,
  saveDiscoveredSecret,
  SECRET_TIDBITS,
  type SecretMeta,
  STAIRWELL_SECRET,
  SUNSET_STAR_SECRET,
} from './utils/discoveryStore';
import { preloadGiftAssets, preloadOpeningAssets } from './utils/imagePreload';
import { DEFAULT_BOOK, DEFAULT_NOTES } from './utils/localStore';
import { SCENE_TRANSITION } from './utils/motionTokens';
import { getDefaultWorldData, loadWorldData, saveWorldData } from './utils/peanutsWorldStore';
import { playSecretChime } from './utils/soundFx';

const TEMPLATE_META_KEY = 'holiday_special_bundle_v2';

function loadInitialBundle(): FullTemplateBundle {
  const shared = parseTemplateShareHash();
  const baseWorld = loadWorldData(DEFAULT_BOOK.id);
  let book = DEFAULT_BOOK;
  let themeAccent: ThemeAccent = 'classic-red';
  let vouchers = DEFAULT_VOUCHERS;

  try {
    const raw = window.localStorage.getItem(TEMPLATE_META_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<FullTemplateBundle>;
      if (parsed.book) book = { ...DEFAULT_BOOK, ...parsed.book };
      if (parsed.themeAccent) themeAccent = parsed.themeAccent;
      if (Array.isArray(parsed.vouchers) && parsed.vouchers.length > 0) {
        vouchers = parsed.vouchers;
      }
    }
  } catch {
    // ignore
  }

  if (shared) {
    return {
      book: {
        ...book,
        honoreeName: shared.honoreeName ?? book.honoreeName,
        headline: shared.headline ?? book.headline,
        birthdayDate: shared.birthdayDate ?? book.birthdayDate,
      },
      themeAccent: shared.themeAccent ?? themeAccent,
      worldData: shared.settings
        ? { ...baseWorld, settings: { ...baseWorld.settings, ...shared.settings } }
        : baseWorld,
      vouchers: shared.vouchers ?? vouchers,
    };
  }

  return { book, themeAccent, worldData: baseWorld, vouchers };
}

const noop = () => {};
const noopAsync = async () => {};

export default function App() {
  const [bundle, setBundle] = useState<FullTemplateBundle>(() => loadInitialBundle());
  const [studioOpen, setStudioOpen] = useState(false);
  const [scene, setScene] = useState<SceneId>('opening');
  const [lightboxAttachment, setLightboxAttachment] = useState<NoteAttachment | null>(null);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [discoveredSecrets, setDiscoveredSecrets] = useState<string[]>(() =>
    loadDiscoveredSecrets()
  );
  const [openedMailIds, setOpenedMailIds] = useState<string[]>(() => loadOpenedMailIds());
  const [visitedScenes, setVisitedScenes] = useState<SceneId[]>([]);
  const [activeTidbit, setActiveTidbit] = useState<SecretMeta | null>(null);
  const [activeTidbitIsNew, setActiveTidbitIsNew] = useState(false);
  const [pendingGrandReward, setPendingGrandReward] = useState(false);
  const [riddleLedgerOpen, setRiddleLedgerOpen] = useState(false);

  const { book, worldData, vouchers, themeAccent } = bundle;
  const honoreeName = book.honoreeName.trim();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeAccent);
    document.title = honoreeName
      ? `Merry Christmas, ${honoreeName} — A Christmas Special`
      : 'A Christmas Special — Interactive Holiday Template';
  }, [themeAccent, honoreeName]);

  useEffect(() => {
    preloadOpeningAssets();
    return preloadGiftAssets();
  }, []);

  const persistBundle = useCallback((next: FullTemplateBundle) => {
    setBundle(next);
    saveWorldData(next.book.id, next.worldData);
    try {
      window.localStorage.setItem(
        TEMPLATE_META_KEY,
        JSON.stringify({
          book: next.book,
          themeAccent: next.themeAccent,
          vouchers: next.vouchers,
        })
      );
    } catch {
      // ignore
    }
  }, []);

  const handleReset = useCallback(() => {
    const fresh: FullTemplateBundle = {
      book: DEFAULT_BOOK,
      themeAccent: 'classic-red',
      worldData: getDefaultWorldData(),
      vouchers: DEFAULT_VOUCHERS,
    };
    persistBundle(fresh);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, [persistBundle]);

  const updateWorld = useCallback(
    (updater: (prev: FullTemplateBundle['worldData']) => FullTemplateBundle['worldData']) => {
      setBundle((prev) => {
        const next: FullTemplateBundle = { ...prev, worldData: updater(prev.worldData) };
        saveWorldData(next.book.id, next.worldData);
        return next;
      });
    },
    []
  );

  const triggerCelebrate = useCallback(() => {
    setConfettiBurstKey((k) => k + 1);
  }, []);

  const handleSelectScene = useCallback((target: SceneId) => {
    setScene(target);
    if (target !== 'opening' && target !== 'neighbourhood') {
      setVisitedScenes((prev) => (prev.includes(target) ? prev : [...prev, target]));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDiscoverSecret = useCallback((id: string) => {
    const tidbit = [
      ...SECRET_TIDBITS,
      SUNSET_STAR_SECRET,
      PARTY_ROOM_SECRET,
      STAIRWELL_SECRET,
    ].find((t) => t.id === id);
    if (!tidbit) return;
    const current = loadDiscoveredSecrets();
    const already = current.includes(id);
    const next = already ? current : saveDiscoveredSecret(id);
    setDiscoveredSecrets(next);
    setActiveTidbitIsNew(!already);
    setActiveTidbit(tidbit);
    playSecretChime();
    if (
      !already &&
      id !== SUNSET_STAR_SECRET.id &&
      id !== PARTY_ROOM_SECRET.id &&
      id !== STAIRWELL_SECRET.id &&
      SECRET_TIDBITS.every((t) => next.includes(t.id))
    ) {
      setPendingGrandReward(true);
      setConfettiBurstKey((k) => k + 1);
    }
  }, []);

  const handleCloseTidbit = useCallback(() => {
    if (pendingGrandReward) {
      setPendingGrandReward(false);
      setActiveTidbitIsNew(true);
      setActiveTidbit(ALL_SECRETS_BONUS_TIDBIT);
      playSecretChime();
      setConfettiBurstKey((k) => k + 1);
      return;
    }
    setActiveTidbit(null);
  }, [pendingGrandReward]);

  const handleMarkMailOpened = useCallback((id: string) => {
    setOpenedMailIds(markMailOpened(id));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-[#1A1917] relative">
        <AmbientOverlay enabled={snowEnabled} />
        <ConfettiCanvas burstKey={confettiBurstKey} />

        <AnimatePresence mode="wait">
          <motion.div
            key={scene}
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.985 }}
            transition={SCENE_TRANSITION}
          >
            {scene === 'opening' ? (
              <OpeningScene
                honoreeName={honoreeName}
                greetingText={worldData.settings.openingGreeting}
                onEnterNeighbourhood={() => handleSelectScene('neighbourhood')}
                onDiscoverSecret={handleDiscoverSecret}
                onCelebrate={triggerCelebrate}
                onOpenCustomizer={() => setStudioOpen(true)}
              />
            ) : scene === 'neighbourhood' ? (
              <NeighbourhoodMap
                honoreeName={honoreeName}
                onSelectScene={handleSelectScene}
                onOpenOpening={() => handleSelectScene('opening')}
                onDiscoverSecret={handleDiscoverSecret}
                discoveredSecrets={discoveredSecrets}
                visitedScenes={visitedScenes}
                snowEnabled={snowEnabled}
                onToggleSnow={() => setSnowEnabled((s) => !s)}
                onOpenRiddles={() => setRiddleLedgerOpen(true)}
                onCelebrate={triggerCelebrate}
                onOpenCustomizer={() => setStudioOpen(true)}
              />
            ) : scene === 'doghouse' ? (
              <DoghouseScene
                items={worldData.doghouseItems}
                onUpdateItem={(updated) =>
                  updateWorld((w) => ({
                    ...w,
                    doghouseItems: w.doghouseItems.map((it) => (it.id === updated.id ? updated : it)),
                  }))
                }
                notes={DEFAULT_NOTES}
                attachmentsByNote={{}}
                canWrite={true}
                onBack={() => handleSelectScene('neighbourhood')}
                onOpenComposer={noop}
                onEditNote={noop}
                onDeleteNote={noop}
                onOpenLightbox={(att) => setLightboxAttachment(att)}
                onSaveNote={noopAsync}
                onDiscoverSecret={handleDiscoverSecret}
              />
            ) : scene === 'mailbox' ? (
              <MailboxScene
                defaultAuthorName="Your Secret Santa"
                letters={worldData.mailboxLetters}
                onUpdateLetters={(updater) =>
                  updateWorld((w) => ({
                    ...w,
                    mailboxLetters: typeof updater === 'function' ? updater(w.mailboxLetters) : updater,
                  }))
                }
                notes={DEFAULT_NOTES}
                attachmentsByNote={{}}
                canWrite={true}
                onBack={() => handleSelectScene('neighbourhood')}
                onEditNote={noop}
                onDeleteNote={noop}
                onOpenLightbox={(att) => setLightboxAttachment(att)}
                openedMailIds={openedMailIds}
                onMarkMailOpened={handleMarkMailOpened}
                onDiscoverSecret={handleDiscoverSecret}
                onCelebrate={triggerCelebrate}
              />
            ) : scene === 'story' ? (
              <OurStoryScene
                events={worldData.storyEvents}
                onUpdateEvents={(updater) =>
                  updateWorld((w) => ({
                    ...w,
                    storyEvents: typeof updater === 'function' ? updater(w.storyEvents) : updater,
                  }))
                }
                canWrite={true}
                onBack={() => handleSelectScene('neighbourhood')}
              />
            ) : scene === 'dressup' ? (
              <SnoopyDressUpScene
                honoreeName={honoreeName}
                onBack={() => handleSelectScene('neighbourhood')}
                onCelebrate={triggerCelebrate}
              />
            ) : scene === 'football' ? (
              <SnoopyFootballScene
                onBack={() => handleSelectScene('neighbourhood')}
                onCelebrate={triggerCelebrate}
              />
            ) : scene === 'comic' ? (
              <FriendshipComicScene
                defaultAuthorName="Your Secret Santa"
                hiddenStarterPanelIds={worldData.hiddenStarterPanelIds}
                onHideStarterPanel={(id) =>
                  updateWorld((w) => ({
                    ...w,
                    hiddenStarterPanelIds: [...w.hiddenStarterPanelIds, id],
                  }))
                }
                notes={DEFAULT_NOTES}
                attachmentsByNote={{}}
                canWrite={true}
                onBack={() => handleSelectScene('neighbourhood')}
                onOpenComposer={noop}
                onEditNote={noop}
                onDeleteNote={noop}
                onSaveNote={noopAsync}
                onDiscoverSecret={handleDiscoverSecret}
              />
            ) : scene === 'picnic' ? (
              <PicnicScene
                items={worldData.picnicItems}
                onUpdateItem={(updated) =>
                  updateWorld((w) => ({
                    ...w,
                    picnicItems: w.picnicItems.map((it) => (it.id === updated.id ? updated : it)),
                  }))
                }
                canWrite={true}
                onBack={() => handleSelectScene('neighbourhood')}
                onDiscoverSecret={handleDiscoverSecret}
              />
            ) : scene === 'typewriter' ? (
              <TypewriterScene
                typewriterNotes={worldData.typewriterNotes}
                onUpdateTypewriterNotes={(updater) =>
                  updateWorld((w) => ({
                    ...w,
                    typewriterNotes:
                      typeof updater === 'function' ? updater(w.typewriterNotes) : updater,
                  }))
                }
                notes={DEFAULT_NOTES}
                canWrite={true}
                onBack={() => handleSelectScene('neighbourhood')}
                onEditNote={noop}
                onDeleteNote={noop}
                onDiscoverSecret={handleDiscoverSecret}
                onCelebrate={triggerCelebrate}
              />
            ) : scene === 'music' ? (
              <MusicCornerScene
                settings={worldData.settings}
                onUpdateSettings={(partial) =>
                  updateWorld((w) => ({ ...w, settings: { ...w.settings, ...partial } }))
                }
                canWrite={true}
                onBack={() => handleSelectScene('neighbourhood')}
                onDiscoverSecret={handleDiscoverSecret}
              />
            ) : scene === 'celebration' ? (
              <CelebrationRoomScene
                honoreeName={honoreeName}
                onBack={() => handleSelectScene('neighbourhood')}
                onCelebrate={triggerCelebrate}
                onDiscoverSecret={handleDiscoverSecret}
              />
            ) : scene === 'snowglobe' ? (
              <SnowGlobeScene
                honoreeName={honoreeName}
                onBack={() => handleSelectScene('neighbourhood')}
                onCelebrate={triggerCelebrate}
              />
            ) : scene === 'tickets' ? (
              <ScratchTicketsScene
                customTickets={vouchers}
                onBack={() => handleSelectScene('neighbourhood')}
                onCelebrate={triggerCelebrate}
              />
            ) : scene === 'treats' ? (
              <TreatCatchGameScene
                onBack={() => handleSelectScene('neighbourhood')}
                onCelebrate={triggerCelebrate}
              />
            ) : scene === 'starry' ? (
              <StarWishScene
                honoreeName={honoreeName}
                onBack={() => handleSelectScene('neighbourhood')}
                onCelebrate={triggerCelebrate}
              />
            ) : (
              <FinalLetterScene
                honoreeName={honoreeName}
                settings={worldData.settings}
                onUpdateSettings={(partial) =>
                  updateWorld((w) => ({ ...w, settings: { ...w.settings, ...partial } }))
                }
                canWrite={true}
                onBack={() => handleSelectScene('neighbourhood')}
                onCelebrate={triggerCelebrate}
                onDiscoverSecret={handleDiscoverSecret}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <TemplateStudioModal
          open={studioOpen}
          bundle={bundle}
          onChange={persistBundle}
          onReset={handleReset}
          onClose={() => setStudioOpen(false)}
        />

        <LightboxModal
          attachment={lightboxAttachment}
          onClose={() => setLightboxAttachment(null)}
        />
        <RiddleLedgerModal
          open={riddleLedgerOpen}
          discoveredIds={discoveredSecrets}
          onClose={() => setRiddleLedgerOpen(false)}
          onSelectFound={(tidbit) => {
            setRiddleLedgerOpen(false);
            setActiveTidbitIsNew(false);
            setActiveTidbit(tidbit);
            playSecretChime();
          }}
        />
        <SecretTidbitModal
          tidbit={activeTidbit}
          isNew={activeTidbitIsNew}
          onClose={handleCloseTidbit}
        />
      </div>
    </MotionConfig>
  );
}
