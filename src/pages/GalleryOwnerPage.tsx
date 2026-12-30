import {useEffect, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  PencilLine,
  UserRound,
  X,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  OwnerProfile,
} from '../data/restaurantData';
import {SmartImage} from '../components/SmartImage';

interface GalleryOwnerPageProps {
  owner: OwnerProfile;
  onUpdateOwner: (updated: OwnerProfile) => void;
}

const GALLERY_FILTERS: ('All' | GalleryCategory)[] = [
  'All',
  'Dining',
  'Bar',
  'Exterior',
  'Events',
];

export function GalleryOwnerPage({owner, onUpdateOwner}: GalleryOwnerPageProps) {
  const [filter, setFilter] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [editingOwner, setEditingOwner] = useState(false);
  const [draftOwner, setDraftOwner] = useState<OwnerProfile>(owner);

  const filteredItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const handleSaveOwner = () => {
    onUpdateOwner(draftOwner);
    setEditingOwner(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Page Intro */}
      <header className="border-b border-[#ddd4c5] pb-8 dark:border-[#2c2620]">
        <p className="text-xs font-semibold tracking-wider text-[#1f5c45] uppercase dark:text-[#63b595]">
          People &amp; Spaces
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-[#1b1714] sm:text-5xl dark:text-[#f4efe6]">
          Gallery &amp; Owner Story
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#524940] sm:text-base dark:text-[#b8afa2]">
          Step inside our dining room, lounge bar, and twilight veranda in Nagve—and customize the
          owner story placeholders below anytime.
        </p>
      </header>

      {/* Dedicated Owner Story Section */}
      <section aria-labelledby="owner-story-heading" className="mt-12">
        <div className="grid items-stretch gap-8 overflow-hidden rounded-2xl border border-[#ddd4c5] bg-[#fffdf9] lg:grid-cols-12 dark:border-[#2c2620] dark:bg-[#1a1714]">
          <div className="flex min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-[#2a221b] via-[#1f1b17] to-[#13110e] p-8 text-center lg:col-span-4 lg:min-h-full">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#d99026]/45 bg-[#d99026]/10 text-[#d99026]">
              <UserRound className="h-11 w-11" aria-hidden="true" />
            </div>
            <p className="font-display mt-5 text-lg font-semibold text-[#f4efe6]">
              Owner Photo Placeholder
            </p>
            <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-[#b8afa2]">
              Ideal aspect ratio 3:4 portrait shot of the owner or founding team.
            </p>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-8">
            {editingOwner ? (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                    Owner Name
                    <input
                      type="text"
                      value={draftOwner.name}
                      onChange={(e) => setDraftOwner({...draftOwner, name: e.target.value})}
                      className="mt-1 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] px-3 py-2 text-sm text-[#1b1714] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6]"
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                    Established Label
                    <input
                      type="text"
                      value={draftOwner.sinceLabel}
                      onChange={(e) => setDraftOwner({...draftOwner, sinceLabel: e.target.value})}
                      className="mt-1 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] px-3 py-2 text-sm text-[#1b1714] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6]"
                    />
                  </label>
                </div>

                <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                  Owner Quote
                  <input
                    type="text"
                    value={draftOwner.quote}
                    onChange={(e) => setDraftOwner({...draftOwner, quote: e.target.value})}
                    className="mt-1 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] px-3 py-2 text-sm text-[#1b1714] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6]"
                  />
                </label>

                <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                  Story Paragraph 1
                  <textarea
                    rows={3}
                    value={draftOwner.storyParagraphOne}
                    onChange={(e) =>
                      setDraftOwner({...draftOwner, storyParagraphOne: e.target.value})
                    }
                    className="mt-1 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] p-3 text-sm text-[#1b1714] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6]"
                  />
                </label>

                <label className="block text-xs font-medium text-[#524940] dark:text-[#b8afa2]">
                  Story Paragraph 2
                  <textarea
                    rows={3}
                    value={draftOwner.storyParagraphTwo}
                    onChange={(e) =>
                      setDraftOwner({...draftOwner, storyParagraphTwo: e.target.value})
                    }
                    className="mt-1 w-full rounded-lg border border-[#cfc4b2] bg-[#f7f3ec] p-3 text-sm text-[#1b1714] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6]"
                  />
                </label>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleSaveOwner}
                    className="rounded-lg bg-[#9e5d0c] px-4 py-2 text-xs font-semibold text-[#fffdf9] dark:bg-[#d99026] dark:text-[#12100e]"
                  >
                    Save Owner Story
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftOwner(owner);
                      setEditingOwner(false);
                    }}
                    className="rounded-lg border border-[#cfc4b2] px-4 py-2 text-xs font-medium text-[#524940] dark:border-[#3a322a] dark:text-[#b8afa2]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#665c52] dark:text-[#9c9286]">
                      {owner.role} · {owner.sinceLabel}
                    </p>
                    <h2
                      id="owner-story-heading"
                      className="mt-1 text-2xl font-semibold text-[#1b1714] sm:text-3xl dark:text-[#f4efe6]"
                    >
                      {owner.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftOwner(owner);
                      setEditingOwner(true);
                    }}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#cfc4b2] px-3 py-1.5 text-xs font-medium text-[#1b1714] hover:border-[#9e5d0c] dark:border-[#3a322a] dark:text-[#f4efe6] dark:hover:border-[#d99026]"
                  >
                    <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit Owner Details</span>
                  </button>
                </div>

                <blockquote className="font-display mt-5 rounded-lg bg-[#efe9de]/70 p-4 text-lg leading-snug text-[#1b1714] italic dark:bg-[#24201b] dark:text-[#f4efe6]">
                  “{owner.quote}”
                </blockquote>

                <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#524940] sm:text-base dark:text-[#c7beb2]">
                  <p>{owner.storyParagraphOne}</p>
                  <p>{owner.storyParagraphTwo}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox Photo Grid */}
      <section aria-labelledby="photo-gallery-heading" className="mt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="photo-gallery-heading"
              className="text-2xl font-semibold text-[#1b1714] sm:text-3xl dark:text-[#f4efe6]"
            >
              Venue Gallery
            </h2>
            <p className="mt-1 text-sm text-[#524940] dark:text-[#b8afa2]">
              Select any photograph to open the full-screen lightbox view.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by section"
            className="flex gap-2 overflow-x-auto pb-1"
          >
            {GALLERY_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#1b1714] text-[#f7f3ec] dark:bg-[#d99026] dark:text-[#12100e]'
                      : 'border border-[#ddd4c5] bg-[#fffdf9] text-[#524940] hover:border-[#9e5d0c] dark:border-[#302923] dark:bg-[#1a1714] dark:text-[#c7beb2] dark:hover:border-[#d99026]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-xl border border-[#ddd4c5] bg-[#1a1714] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5d0c] dark:border-[#2c2620] dark:focus-visible:outline-[#d99026] ${
                item.aspect === 'wide' && filter === 'All' ? 'sm:col-span-2' : ''
              }`}
            >
              <div
                className={`w-full overflow-hidden ${
                  item.aspect === 'wide' && filter === 'All' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  fallbackLabel={item.title}
                  accentTone={item.accentTone}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100e]/85 via-[#12100e]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                <div>
                  <p className="text-xs text-[#e0d6c6]">{item.category}</p>
                  <p className="font-display mt-0.5 text-base font-semibold text-[#fffdf9] sm:text-lg">
                    {item.title}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#12100e]/60 text-[#f4efe6] transition-colors group-hover:bg-[#d99026] group-hover:text-[#12100e]">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0b0a]/92 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#3a322a] bg-[#181512]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-[#12100e]/80 text-[#f4efe6] hover:bg-[#d99026] hover:text-[#12100e]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#12100e]">
              <SmartImage
                src={activePhoto.image}
                alt={activePhoto.title}
                fallbackLabel={activePhoto.title}
                accentTone={activePhoto.accentTone}
                className="h-full w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg bg-[#12100e]/80 text-[#f4efe6] hover:bg-[#d99026] hover:text-[#12100e]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    aria-label="Next photo"
                    className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg bg-[#12100e]/80 text-[#f4efe6] hover:bg-[#d99026] hover:text-[#12100e]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-1 border-t border-[#2c2620] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-[#d99026]">{activePhoto.category}</p>
                <h3 className="font-display text-lg font-semibold text-[#f4efe6]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[#b8afa2]">{activePhoto.caption}</p>
              </div>
              <span className="tabular-nums shrink-0 text-xs text-[#9c9286]">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
