import {ArrowRight, MessageCircle, Phone, Star, UserRound} from 'lucide-react';
import {
  IMAGES,
  MenuItem,
  OwnerProfile,
  PageRoute,
  RESTAURANT_INFO,
  SAMPLE_REVIEWS,
} from '../data/restaurantData';
import {SmartImage} from '../components/SmartImage';

interface HomePageProps {
  menuItems: MenuItem[];
  owner: OwnerProfile;
  onNavigate: (page: PageRoute) => void;
}

export function HomePage({menuItems, owner, onNavigate}: HomePageProps) {
  const featuredItems = menuItems.filter((item) => item.featured).slice(0, 6);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative isolate overflow-hidden bg-[#12100e]">
        <img
          src={IMAGES.heroLounge}
          alt="Warm evening dining room and bar at Three Star Restaurant and Bar in Nagve, Goa"
          referrerPolicy="no-referrer"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#12100e] via-[#12100e]/65 to-[#12100e]/35"
        />

        <div className="mx-auto flex min-h-[540px] max-w-6xl flex-col justify-end px-4 py-16 sm:min-h-[600px] sm:px-6 lg:py-20">
          <p className="text-sm font-medium text-[#e7d8c2]">
            {RESTAURANT_INFO.addressLine1} · {RESTAURANT_INFO.addressLine2} ·{' '}
            <span className="tabular-nums">{RESTAURANT_INFO.rating} / 5</span> ({RESTAURANT_INFO.reviewCount} reviews)
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-[#fffdf9] sm:text-5xl lg:text-6xl">
            {RESTAURANT_INFO.name}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#e7dfd3] sm:text-lg">
            {RESTAURANT_INFO.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#d99026] px-6 py-3 text-sm font-semibold text-[#12100e] transition-colors hover:bg-[#e5a33e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4efe6]"
            >
              <span>Reserve a Table</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#f4efe6]/40 bg-[#12100e]/60 px-5 py-3 text-sm font-medium text-[#fffdf9] backdrop-blur-sm transition-colors hover:border-[#d99026] hover:text-[#d99026]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">Call {RESTAURANT_INFO.phoneDisplay}</span>
            </a>

            <a
              href={RESTAURANT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#63b595]/60 bg-[#12100e]/60 px-5 py-3 text-sm font-medium text-[#9ce0c4] backdrop-blur-sm transition-colors hover:bg-[#1f5c45] hover:text-[#fffdf9]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section
        aria-label="Restaurant highlights"
        className="theme-surface border-b border-[#ddd4c5] bg-[#fffdf9] dark:border-[#2c2620] dark:bg-[#181512]"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#ddd4c5] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x dark:divide-[#2c2620]">
          <div className="py-6 sm:pr-6 lg:px-6 lg:first:pl-0">
            <p className="text-xs font-medium text-[#665c52] dark:text-[#9c9286]">Opening Hours</p>
            <p className="tabular-nums mt-1 text-base font-semibold text-[#1b1714] dark:text-[#f4efe6]">
              11:30 AM – 11:00 PM
            </p>
            <p className="mt-0.5 text-xs text-[#665c52] dark:text-[#9c9286]">Open Monday to Sunday</p>
          </div>
          <div className="py-6 sm:pl-6 lg:px-6">
            <p className="text-xs font-medium text-[#665c52] dark:text-[#9c9286]">Google Rating</p>
            <p className="tabular-nums mt-1 flex items-center gap-1.5 text-base font-semibold text-[#1b1714] dark:text-[#f4efe6]">
              <Star className="h-4 w-4 fill-[#d99026] text-[#d99026]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.rating} out of 5</span>
            </p>
            <p className="tabular-nums mt-0.5 text-xs text-[#665c52] dark:text-[#9c9286]">
              From {RESTAURANT_INFO.reviewCount} Google reviews
            </p>
          </div>
          <div className="py-6 sm:pr-6 lg:px-6">
            <p className="text-xs font-medium text-[#665c52] dark:text-[#9c9286]">Kitchen Style</p>
            <p className="mt-1 text-base font-semibold text-[#1b1714] dark:text-[#f4efe6]">
              Goan, Tandoor &amp; Bar
            </p>
            <p className="mt-0.5 text-xs text-[#665c52] dark:text-[#9c9286]">Seafood, biryanis, mocktails</p>
          </div>
          <div className="py-6 sm:pl-6 lg:px-6 lg:last:pr-0">
            <p className="text-xs font-medium text-[#665c52] dark:text-[#9c9286]">Location</p>
            <p className="mt-1 text-base font-semibold text-[#1b1714] dark:text-[#f4efe6]">
              Verna Pirni, Nagve
            </p>
            <p className="tabular-nums mt-0.5 text-xs text-[#665c52] dark:text-[#9c9286]">Goa 403722</p>
          </div>
        </div>
      </section>

      {/* Featured Food & Beverage Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#1f5c45] uppercase dark:text-[#63b595]">
              From the Kitchen &amp; Bar
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#1b1714] sm:text-4xl dark:text-[#f4efe6]">
              Signature Plates &amp; Pours
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap text-sm font-semibold text-[#9e5d0c] transition-opacity hover:opacity-80 sm:self-auto dark:text-[#d99026]"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="theme-surface group flex flex-col overflow-hidden rounded-xl border border-[#ddd4c5] bg-[#fffdf9] transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#2c2620] dark:bg-[#1a1714]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#efe9de] dark:bg-[#24201b]">
                <SmartImage
                  src={item.image}
                  alt={item.name}
                  fallbackLabel={item.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#665c52] dark:text-[#9c9286]">
                  {item.category} · {item.dietary}
                </p>
                <div className="mt-1.5 flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                    {item.name}
                  </h3>
                  <span className="tabular-nums shrink-0 text-base font-semibold text-[#9e5d0c] dark:text-[#d99026]">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#524940] dark:text-[#b8afa2]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#665c52] dark:text-[#9c9286]">
          Prices shown are editable placeholders in INR (₹). Update any dish price directly on the Menu page.
        </p>
      </section>

      {/* Owner Welcome Card */}
      <section className="theme-surface border-y border-[#ddd4c5] bg-[#efe9de]/70 dark:border-[#2c2620] dark:bg-[#181512]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid items-stretch gap-8 overflow-hidden rounded-2xl border border-[#ddd4c5] bg-[#fffdf9] lg:grid-cols-12 dark:border-[#2c2620] dark:bg-[#1f1b17]">
            {/* Photo Placeholder */}
            <div className="flex min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#2b241d] via-[#1f1b17] to-[#151210] p-8 text-center lg:col-span-5 lg:min-h-full">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#d99026]/40 bg-[#d99026]/10 text-[#d99026]">
                <UserRound className="h-9 w-9" aria-hidden="true" />
              </div>
              <p className="font-display mt-5 text-lg font-semibold text-[#f4efe6]">
                Owner Portrait Placeholder
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#b8afa2]">
                Replace with a portrait photograph of the host or founding family at Three Star.
              </p>
            </div>

            {/* Welcome Copy */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#1f5c45] uppercase dark:text-[#63b595]">
                A Note From Our Host
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#1b1714] sm:text-4xl dark:text-[#f4efe6]">
                Warm Hospitality in Nagve
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#524940] dark:text-[#c7beb2]">
                {owner.welcomeMessage}
              </p>
              <div className="mt-6">
                <p className="font-semibold text-[#1b1714] dark:text-[#f4efe6]">{owner.name}</p>
                <p className="text-xs text-[#665c52] dark:text-[#9c9286]">{owner.role}</p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#1b1714] px-5 py-2.5 text-sm font-semibold text-[#f7f3ec] transition-colors hover:bg-[#332c26] dark:bg-[#f4efe6] dark:text-[#12100e] dark:hover:bg-[#e5ddd0]"
                >
                  <span>Read Owner Story &amp; Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Customer Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9e5d0c] uppercase dark:text-[#d99026]">
              Guest Feedback
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#1b1714] sm:text-4xl dark:text-[#f4efe6]">
              Rated {RESTAURANT_INFO.rating} / 5 on Google
            </h2>
            <p className="tabular-nums mt-1 text-sm text-[#524940] dark:text-[#b8afa2]">
              Based on {RESTAURANT_INFO.reviewCount} guest reviews · Sample review cards below are editable placeholders.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap text-sm font-semibold text-[#9e5d0c] transition-opacity hover:opacity-80 sm:self-auto dark:text-[#d99026]"
          >
            <span>See All Reviews &amp; Story</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.slice(0, 3).map((review) => (
            <article
              key={review.id}
              className="theme-surface flex flex-col justify-between rounded-xl border border-[#ddd4c5] bg-[#fffdf9] p-6 dark:border-[#2c2620] dark:bg-[#1a1714]"
            >
              <div>
                <div className="flex items-center gap-1" aria-label={`Rated ${review.rating} out of 5`}>
                  {Array.from({length: 5}).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? 'fill-[#d99026] text-[#d99026]'
                          : 'text-[#d4cab8] dark:text-[#3f372e]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                  <span className="tabular-nums ml-1.5 text-xs font-medium text-[#665c52] dark:text-[#9c9286]">
                    {review.rating}.0
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#3d352e] dark:text-[#d4ccc0]">
                  “{review.comment}”
                </p>
              </div>
              <div className="mt-6 border-t border-[#eee7db] pt-4 dark:border-[#2c2620]">
                <p className="text-sm font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                  {review.author}
                </p>
                <p className="text-xs text-[#665c52] dark:text-[#9c9286]">
                  {review.context} · {review.dateLabel}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
