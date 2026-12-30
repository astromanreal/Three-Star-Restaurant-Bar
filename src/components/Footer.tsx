import {ExternalLink, MapPin, MessageCircle, Navigation, Phone} from 'lucide-react';
import {PageRoute, RESTAURANT_INFO} from '../data/restaurantData';

interface FooterProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  responsibleServiceNotice: string;
}

export function Footer({activePage, onNavigate, responsibleServiceNotice}: FooterProps) {
  return (
    <footer className="theme-surface border-t border-[#ddd4c5] bg-[#efe9de] dark:border-[#2c2620] dark:bg-[#181512]">
      {/* Dedicated Satellite View Location Strip on every page */}
      <section aria-label="Satellite location map" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#1f5c45] uppercase dark:text-[#63b595]">
                Find Us in Nagve
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#1b1714] sm:text-3xl dark:text-[#f4efe6]">
                {RESTAURANT_INFO.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#524940] dark:text-[#b8afa2]">
                {RESTAURANT_INFO.fullAddress}
              </p>
              <p className="mt-1 text-sm text-[#524940] dark:text-[#b8afa2]">
                {RESTAURANT_INFO.hours}
              </p>
              <p className="tabular-nums mt-2 flex items-center gap-1.5 text-xs text-[#665c52] dark:text-[#9c9286]">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_INFO.coordinatesDisplay}</span>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#9e5d0c] px-4 py-2 text-sm font-semibold text-[#fffdf9] transition-colors hover:bg-[#854e0a] dark:bg-[#d99026] dark:text-[#12100e] dark:hover:bg-[#e5a33e]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={RESTAURANT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#1f5c45] px-4 py-2 text-sm font-semibold text-[#1f5c45] transition-colors hover:bg-[#1f5c45] hover:text-[#fffdf9] dark:border-[#63b595] dark:text-[#63b595] dark:hover:bg-[#63b595] dark:hover:text-[#12100e]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#cfc4b2] bg-[#fffdf9] px-4 py-2 text-sm font-medium text-[#1b1714] transition-colors hover:border-[#9e5d0c] hover:text-[#9e5d0c] dark:border-[#3a322a] dark:bg-[#1f1b17] dark:text-[#f4efe6] dark:hover:border-[#d99026] dark:hover:text-[#d99026]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#ddd4c5] bg-[#dfd7c9] lg:col-span-7 dark:border-[#322b24] dark:bg-[#12100e]">
            <iframe
              title="Satellite view map of Three Star Restaurant and Bar, Verna Pirni, Nagve, Goa"
              src={RESTAURANT_INFO.mapEmbedUrl}
              className="h-72 w-full border-0 lg:h-full lg:min-h-[260px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Bottom Legal, Nav & Responsible Service Strip */}
      <div className="border-t border-[#ddd4c5] dark:border-[#2c2620]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#524940] dark:text-[#b8afa2]">
              {(
                [
                  {id: 'home', label: 'Home'},
                  {id: 'menu', label: 'Menu'},
                  {id: 'gallery', label: 'Gallery & Owner'},
                  {id: 'about', label: 'About & Reviews'},
                  {id: 'contact', label: 'Contact'},
                ] as {id: PageRoute; label: string}[]
              ).map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`whitespace-nowrap transition-colors hover:text-[#9e5d0c] dark:hover:text-[#d99026] ${
                    activePage === link.id ? 'font-semibold text-[#1b1714] dark:text-[#f4efe6]' : ''
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <p className="tabular-nums text-xs text-[#665c52] dark:text-[#9c9286]">
              © {new Date().getFullYear()} {RESTAURANT_INFO.name} · {RESTAURANT_INFO.addressLine2}
            </p>
          </div>

          <p className="mt-4 max-w-4xl border-t border-[#ddd4c5]/70 pt-4 text-xs leading-relaxed text-[#665c52] dark:border-[#2c2620] dark:text-[#9c9286]">
            {responsibleServiceNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
