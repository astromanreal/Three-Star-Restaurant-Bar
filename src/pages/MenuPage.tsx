import {useState} from 'react';
import {Check, PencilLine, RotateCcw, ShieldAlert} from 'lucide-react';
import {MENU_CATEGORIES, MenuCategory, MenuItem} from '../data/restaurantData';

interface MenuPageProps {
  menuItems: MenuItem[];
  onUpdatePrice: (id: string, newPrice: number) => void;
  onResetMenu: () => void;
  responsibleServiceNotice: string;
  onUpdateNotice: (text: string) => void;
}

export function MenuPage({
  menuItems,
  onUpdatePrice,
  onResetMenu,
  responsibleServiceNotice,
  onUpdateNotice,
}: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [editMode, setEditMode] = useState(false);
  const [editingNotice, setEditingNotice] = useState(false);
  const [draftNotice, setDraftNotice] = useState(responsibleServiceNotice);

  const visibleItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const groupedCategories =
    selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];

  const handleSaveNotice = () => {
    const trimmed = draftNotice.trim();
    if (trimmed.length > 0) {
      onUpdateNotice(trimmed);
    }
    setEditingNotice(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Header */}
      <div className="flex flex-col gap-5 border-b border-[#ddd4c5] pb-8 md:flex-row md:items-end md:justify-between dark:border-[#2c2620]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#1f5c45] uppercase dark:text-[#63b595]">
            Kitchen &amp; Lounge Menu
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-[#1b1714] sm:text-5xl dark:text-[#f4efe6]">
            Menu &amp; Bar Card
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#524940] sm:text-base dark:text-[#b8afa2]">
            All prices are listed in Indian Rupees (₹) as editable placeholders so you can adjust
            rates anytime and keep them saved on this device.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setEditMode((prev) => !prev)}
            className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
              editMode
                ? 'border-[#9e5d0c] bg-[#9e5d0c] text-[#fffdf9] dark:border-[#d99026] dark:bg-[#d99026] dark:text-[#12100e]'
                : 'border-[#cfc4b2] bg-[#fffdf9] text-[#1b1714] hover:border-[#9e5d0c] dark:border-[#3a322a] dark:bg-[#1f1b17] dark:text-[#f4efe6] dark:hover:border-[#d99026]'
            }`}
          >
            {editMode ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Done Editing Prices</span>
              </>
            ) : (
              <>
                <PencilLine className="h-4 w-4" aria-hidden="true" />
                <span>Edit Prices (₹)</span>
              </>
            )}
          </button>

          {editMode && (
            <button
              type="button"
              onClick={onResetMenu}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#cfc4b2] bg-transparent px-3 py-2 text-xs font-medium text-[#524940] transition-colors hover:text-[#1b1714] dark:border-[#3a322a] dark:text-[#b8afa2] dark:hover:text-[#f4efe6]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter menu by category"
        className="mt-6 flex gap-2 overflow-x-auto pb-2"
      >
        {(['All', ...MENU_CATEGORIES] as const).map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e5d0c] dark:focus-visible:outline-[#d99026] ${
                active
                  ? 'bg-[#1b1714] text-[#f7f3ec] dark:bg-[#d99026] dark:text-[#12100e]'
                  : 'border border-[#ddd4c5] bg-[#fffdf9] text-[#524940] hover:border-[#9e5d0c] hover:text-[#1b1714] dark:border-[#302923] dark:bg-[#1a1714] dark:text-[#c7beb2] dark:hover:border-[#d99026] dark:hover:text-[#f4efe6]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Menu Sections */}
      <div className="mt-10 space-y-12">
        {groupedCategories.map((category) => {
          const items = visibleItems.filter((i) => i.category === category);
          if (items.length === 0) return null;
          return (
            <section key={category} aria-labelledby={`cat-${category}`}>
              <div className="flex items-baseline justify-between border-b border-[#ddd4c5] pb-3 dark:border-[#2c2620]">
                <h2
                  id={`cat-${category}`}
                  className="text-2xl font-semibold text-[#1b1714] dark:text-[#f4efe6]"
                >
                  {category}
                </h2>
                <span className="tabular-nums text-xs text-[#665c52] dark:text-[#9c9286]">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="theme-surface flex flex-col justify-between rounded-xl border border-[#ddd4c5] bg-[#fffdf9] p-5 dark:border-[#2c2620] dark:bg-[#1a1714]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#665c52] dark:text-[#9c9286]">
                            {item.dietary}
                            {item.featured ? ' · House Favourite' : ''}
                          </p>
                        </div>

                        {editMode ? (
                          <label className="flex shrink-0 items-center gap-1 rounded-lg border border-[#9e5d0c] bg-[#f7f3ec] px-2.5 py-1.5 text-sm font-semibold text-[#1b1714] dark:border-[#d99026] dark:bg-[#12100e] dark:text-[#f4efe6]">
                            <span className="text-[#9e5d0c] dark:text-[#d99026]">₹</span>
                            <input
                              type="number"
                              min={0}
                              max={99999}
                              aria-label={`Price in rupees for ${item.name}`}
                              value={item.price}
                              onChange={(e) => {
                                const parsed = Number(e.target.value);
                                if (!Number.isNaN(parsed) && parsed >= 0) {
                                  onUpdatePrice(item.id, parsed);
                                }
                              }}
                              className="tabular-nums w-16 bg-transparent text-right focus:outline-none"
                            />
                          </label>
                        ) : (
                          <span className="tabular-nums shrink-0 text-base font-semibold text-[#9e5d0c] dark:text-[#d99026]">
                            ₹{item.price}
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#524940] dark:text-[#b8afa2]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Editable Responsible-Service Notice */}
      <section className="theme-surface mt-14 rounded-xl border border-[#ddd4c5] bg-[#efe9de] p-6 dark:border-[#302923] dark:bg-[#181512]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-[#1f5c45] dark:text-[#63b595]"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-base font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                Responsible Service &amp; Bar Notice
              </h2>
              {editingNotice ? (
                <div className="mt-3 space-y-3">
                  <textarea
                    rows={3}
                    value={draftNotice}
                    onChange={(e) => setDraftNotice(e.target.value)}
                    aria-label="Edit responsible service notice"
                    className="w-full max-w-2xl rounded-lg border border-[#cfc4b2] bg-[#fffdf9] p-3 text-sm text-[#1b1714] focus:border-[#9e5d0c] focus:outline-none dark:border-[#3a322a] dark:bg-[#12100e] dark:text-[#f4efe6] dark:focus:border-[#d99026]"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleSaveNotice}
                      className="rounded-lg bg-[#9e5d0c] px-4 py-2 text-xs font-semibold text-[#fffdf9] dark:bg-[#d99026] dark:text-[#12100e]"
                    >
                      Save Notice
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDraftNotice(responsibleServiceNotice);
                        setEditingNotice(false);
                      }}
                      className="rounded-lg border border-[#cfc4b2] px-4 py-2 text-xs font-medium text-[#524940] dark:border-[#3a322a] dark:text-[#b8afa2]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#524940] dark:text-[#b8afa2]">
                  {responsibleServiceNotice}
                </p>
              )}
            </div>
          </div>

          {!editingNotice && (
            <button
              type="button"
              onClick={() => {
                setDraftNotice(responsibleServiceNotice);
                setEditingNotice(true);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-lg border border-[#cfc4b2] bg-[#fffdf9] px-3 py-1.5 text-xs font-medium text-[#1b1714] hover:border-[#9e5d0c] dark:border-[#3a322a] dark:bg-[#1f1b17] dark:text-[#f4efe6]"
            >
              <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit Notice</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
