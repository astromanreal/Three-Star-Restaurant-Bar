import {ExternalLink, ShieldCheck, Star} from 'lucide-react';
import {
  IMAGES,
  RATING_DISTRIBUTION,
  RESTAURANT_INFO,
  SAMPLE_REVIEWS,
} from '../data/restaurantData';
import {SmartImage} from '../components/SmartImage';

interface AboutReviewsPageProps {
  responsibleServiceNotice: string;
}

export function AboutReviewsPage({responsibleServiceNotice}: AboutReviewsPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Header */}
      <header className="border-b border-[#ddd4c5] pb-8 dark:border-[#2c2620]">
        <p className="text-xs font-semibold tracking-wider text-[#1f5c45] uppercase dark:text-[#63b595]">
          Our Story &amp; Community Reviews
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-[#1b1714] sm:text-5xl dark:text-[#f4efe6]">
          About Three Star
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#524940] sm:text-base dark:text-[#b8afa2]">
          A neighborhood Goan restaurant and lounge bar serving Verna Pirni, Nagve, and surrounding
          South Goa communities seven days a week.
        </p>
      </header>

      {/* Story Split */}
      <section className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
        <div className="overflow-hidden rounded-2xl border border-[#ddd4c5] lg:col-span-6 dark:border-[#2c2620]">
          <SmartImage
            src={IMAGES.exteriorEvening}
            alt="Evening exterior of Three Star Restaurant and Bar in Nagve, Goa"
            className="h-full min-h-[280px] w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center space-y-4 lg:col-span-6">
          <h2 className="text-2xl font-semibold text-[#1b1714] sm:text-3xl dark:text-[#f4efe6]">
            Coastal plates, clay-oven classics, and unhurried evenings
          </h2>
          <p className="text-sm leading-relaxed text-[#524940] sm:text-base dark:text-[#c7beb2]">
            Located right at Verna Pirni in Nagve, Goa 403722, {RESTAURANT_INFO.name} brings
            together everyday Goan coastal comfort food, smoky tandoor starters, hearty brass-handi
            biryanis, and a relaxed evening bar counter.
          </p>
          <p className="text-sm leading-relaxed text-[#524940] sm:text-base dark:text-[#c7beb2]">
            Whether you visit for a weekday working lunch from the Verna industrial area or unwind
            with family and friends after dusk, our kitchen operates continuously from 11:30 AM to
            11:00 PM every day of the week.
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-6 border-t border-[#ddd4c5] pt-6 dark:border-[#2c2620]">
            <div>
              <dt className="text-xs text-[#665c52] dark:text-[#9c9286]">Service Hours</dt>
              <dd className="tabular-nums mt-1 text-base font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                11:30 AM – 11:00 PM
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#665c52] dark:text-[#9c9286]">Days Open</dt>
              <dd className="mt-1 text-base font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                Monday – Sunday
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Google Rating Summary */}
      <section aria-labelledby="reviews-heading" className="mt-16">
        <div className="theme-surface rounded-2xl border border-[#ddd4c5] bg-[#fffdf9] p-7 sm:p-10 dark:border-[#2c2620] dark:bg-[#1a1714]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-[#9e5d0c] uppercase dark:text-[#d99026]">
                Google Reviews Summary
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span
                  id="reviews-heading"
                  className="font-display tabular-nums text-5xl font-semibold text-[#1b1714] dark:text-[#f4efe6]"
                >
                  {RESTAURANT_INFO.rating}
                </span>
                <span className="tabular-nums text-lg text-[#665c52] dark:text-[#9c9286]">
                  / 5
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1" aria-label="3.7 out of 5 stars">
                {Array.from({length: 5}).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < 4
                        ? 'fill-[#d99026] text-[#d99026]'
                        : 'text-[#d4cab8] dark:text-[#3f372e]'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="tabular-nums mt-2 text-sm text-[#524940] dark:text-[#b8afa2]">
                Based on {RESTAURANT_INFO.reviewCount} reviews on Google Maps
              </p>

              <a
                href={RESTAURANT_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#9e5d0c] px-5 py-2.5 text-sm font-semibold text-[#fffdf9] transition-colors hover:bg-[#854e0a] dark:bg-[#d99026] dark:text-[#12100e] dark:hover:bg-[#e5a33e]"
              >
                <span>Write a Review on Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {RATING_DISTRIBUTION.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-sm">
                  <span className="tabular-nums w-14 shrink-0 font-medium text-[#1b1714] dark:text-[#f4efe6]">
                    {row.stars} stars
                  </span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#efe9de] dark:bg-[#2a241e]">
                    <div
                      className="h-full rounded-full bg-[#9e5d0c] dark:bg-[#d99026]"
                      style={{width: `${row.percent}%`}}
                    />
                  </div>
                  <span className="tabular-nums w-12 shrink-0 text-right text-xs text-[#665c52] dark:text-[#9c9286]">
                    {row.count} rev.
                  </span>
                </div>
              ))}
              <p className="pt-2 text-xs text-[#665c52] dark:text-[#9c9286]">
                Star breakdown shown above is an illustrative placeholder aligned with 58 total
                reviews.
              </p>
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="theme-surface flex flex-col justify-between rounded-xl border border-[#ddd4c5] bg-[#fffdf9] p-6 dark:border-[#2c2620] dark:bg-[#1a1714]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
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
                  </div>
                  <span className="text-xs text-[#665c52] dark:text-[#9c9286]">
                    {review.dateLabel}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#3d352e] dark:text-[#d4ccc0]">
                  “{review.comment}”
                </p>
              </div>
              <div className="mt-5 border-t border-[#eee7db] pt-3.5 dark:border-[#2c2620]">
                <p className="text-sm font-semibold text-[#1b1714] dark:text-[#f4efe6]">
                  {review.author}
                </p>
                <p className="text-xs text-[#665c52] dark:text-[#9c9286]">{review.context}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Responsible Service Block */}
      <section className="theme-surface mt-14 rounded-xl border border-[#ddd4c5] bg-[#efe9de] p-6 dark:border-[#302923] dark:bg-[#181512]">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-[#1f5c45] dark:text-[#63b595]"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-base font-semibold text-[#1b1714] dark:text-[#f4efe6]">
              House &amp; Responsible-Service Policy
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#524940] dark:text-[#b8afa2]">
              {responsibleServiceNotice}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
