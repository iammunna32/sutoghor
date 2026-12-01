import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, CheckCircle2, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PatternDivider } from './PatternDivider';
import { ShuttleLogoMark } from './Illustrations';

export function Footer() {
  const { lang, t, addToast, setIsTrackOrderOpen } = useStore();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Mobile accordion state (columns collapse on <md, always open on md+)
  const [openCol, setOpenCol] = useState('shop');

  const handleFooterJoin = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    // Front-end validation only: never transmits or stores personal data
    setSubmitted(true);
    setEmail('');
    addToast(t.home.launchSuccess, 'success');
  };

  const toggleMobileCol = (key) => {
    setOpenCol((prev) => (prev === key ? '' : key));
  };

  return (
    <footer className="relative overflow-hidden bg-primary text-bg mt-12">
      {/* Faint floating paisley & leaf background accents (Change 2) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none hidden md:block absolute top-20 right-10 w-28 h-28 opacity-[0.07] animate-slow-float"
      >
        <path
          d="M60 12C88 22 98 58 76 86C62 104 34 102 26 84C18 66 30 46 48 44C60 42 66 52 60 62"
          stroke="#E0A526"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        fill="none"
        className="pointer-events-none hidden md:block absolute bottom-24 left-8 w-24 h-24 opacity-[0.06] animate-thread-drift-delayed"
      >
        <path
          d="M20 76C22 44 46 22 80 20C78 54 54 78 20 76Z"
          stroke="#FAF5EA"
          strokeWidth="2.5"
        />
        <path d="M22 74L72 28" stroke="#E0A526" strokeWidth="2" />
      </svg>

      {/* Woven-pattern strip on top of footer */}
      <div className="bg-bg-alt relative z-10">
        <PatternDivider variant="jamdani" opacity={0.28} />
      </div>

      <div className="relative z-10 max-w-content mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-8">
        {/* Four Columns (stack and collapse into accordions on mobile, Change 6) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-10 pb-8 md:pb-10 border-b border-white/15">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="p-1.5 rounded-xl bg-bg shrink-0">
                <ShuttleLogoMark className="w-9 h-9" />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span
                    lang="bn"
                    className="font-bangla-display text-2xl text-bg leading-[1.3]"
                  >
                    সুতো ঘর
                  </span>
                  <span
                    lang="en"
                    className="font-english-body text-xs text-highlight font-semibold uppercase tracking-wider"
                  >
                    Suto Ghor
                  </span>
                </div>
                <span
                  lang="bn"
                  className="text-xs text-bg/80 font-bangla-display block mt-1"
                >
                  হাতে বোনা, গল্পে গাঁথা · Woven by hand. Worn with a story.
                </span>
              </div>
            </Link>

            <p className="text-sm text-bg/85 leading-relaxed max-w-sm">
              {t.footer.mission}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              {[
                {
                  name: 'Instagram',
                  href: '#instagram',
                  svg: (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </svg>
                  )
                },
                {
                  name: 'Facebook',
                  href: '#facebook',
                  svg: (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  )
                },
                {
                  name: 'YouTube',
                  href: '#youtube',
                  svg: (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <rect x="2" y="5" width="20" height="14" rx="4" />
                      <polygon points="10,9 15,12 10,15" fill="currentColor" />
                    </svg>
                  )
                }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  onClick={(e) => {
                    e.preventDefault();
                    addToast(
                      lang === 'en'
                        ? `Follow @sutoghor on ${social.name}.`
                        : `${social.name}-এ @sutoghor অনুসরণ করুন।`,
                      'info'
                    );
                  }}
                  aria-label={social.name}
                  className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-bg hover:bg-highlight hover:text-ink hover:border-highlight transition"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Shop (Accordion on mobile) */}
          <div className="lg:col-span-2 border-t border-white/10 pt-3 md:border-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleMobileCol('shop')}
              aria-expanded={openCol === 'shop'}
              className="md:hidden w-full min-h-[44px] flex items-center justify-between font-display text-lg font-semibold text-highlight"
            >
              <span>{t.footer.shopHeading}</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openCol === 'shop' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <h3 className="hidden md:block font-display text-lg font-semibold text-highlight mb-3">
              {t.footer.shopHeading}
            </h3>
            <ul
              className={`space-y-2.5 text-sm text-bg/85 mt-2 md:mt-0 ${
                openCol === 'shop' ? 'block' : 'hidden md:block'
              }`}
            >
              <li>
                <Link to="/shop/sarees" className="hover:text-highlight transition">
                  {t.nav.sarees}
                </Link>
              </li>
              <li>
                <Link to="/shop/kantha" className="hover:text-highlight transition">
                  {t.nav.kantha}
                </Link>
              </li>
              <li>
                <Link to="/shop/community-weaves" className="hover:text-highlight transition">
                  {t.nav.communityWeaves}
                </Link>
              </li>
              <li>
                <Link to="/shop/accessories" className="hover:text-highlight transition">
                  {t.nav.accessories}
                </Link>
              </li>
              <li>
                <Link to="/shop/gifts" className="hover:text-highlight transition">
                  {t.nav.gifts}
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-highlight transition">
                  {t.common.viewAllProducts}
                </Link>
              </li>
              <li>
                <Link to="/crafts" className="hover:text-highlight transition">
                  {t.nav.crafts}
                </Link>
              </li>
              <li>
                <Link to="/crafts#how-its-made" className="hover:text-highlight transition">
                  {t.home.seeHowItsMade}
                </Link>
              </li>
              <li>
                <Link to="/story" className="hover:text-highlight transition">
                  {t.nav.story}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Help (Accordion on mobile) */}
          <div className="lg:col-span-3 border-t border-white/10 pt-3 md:border-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleMobileCol('help')}
              aria-expanded={openCol === 'help'}
              className="md:hidden w-full min-h-[44px] flex items-center justify-between font-display text-lg font-semibold text-highlight"
            >
              <span>{t.footer.helpHeading}</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openCol === 'help' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <h3 className="hidden md:block font-display text-lg font-semibold text-highlight mb-3">
              {t.footer.helpHeading}
            </h3>
            <ul
              className={`space-y-2.5 text-sm text-bg/85 mt-2 md:mt-0 ${
                openCol === 'help' ? 'block' : 'hidden md:block'
              }`}
            >
              <li>
                <Link to="/delivery-faq" className="hover:text-highlight transition">
                  {t.footer.deliveryReturns}
                </Link>
              </li>
              <li>
                <Link to="/delivery-faq#faq" className="hover:text-highlight transition">
                  {t.footer.faq}
                </Link>
              </li>
              <li>
                <Link to="/delivery-faq#care" className="hover:text-highlight transition">
                  {t.footer.careGuide}
                </Link>
              </li>
              <li>
                <Link to="/contact-gifting" className="hover:text-highlight transition">
                  {t.footer.contact}
                </Link>
              </li>
              <li>
                <Link
                  to="/track-order"
                  className="hover:text-highlight transition underline decoration-highlight/60 underline-offset-4"
                >
                  {t.footer.trackOrder}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Join us (Accordion on mobile; old payment text badges removed, Change 3) */}
          <div className="lg:col-span-3 border-t border-white/10 pt-3 md:border-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleMobileCol('join')}
              aria-expanded={openCol === 'join'}
              className="md:hidden w-full min-h-[44px] flex items-center justify-between font-display text-lg font-semibold text-highlight"
            >
              <span>{t.footer.joinHeading}</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  openCol === 'join' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <h3 className="hidden md:block font-display text-lg font-semibold text-highlight mb-3">
              {t.footer.joinHeading}
            </h3>

            <div
              className={`space-y-3 mt-2 md:mt-0 ${
                openCol === 'join' ? 'block' : 'hidden md:block'
              }`}
            >
              <p className="text-xs text-bg/80 leading-relaxed">
                {t.home.launchListSub}
              </p>

              {submitted ? (
                <div className="p-3 rounded-xl bg-secondary/30 border border-secondary text-xs text-bg flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-highlight shrink-0" />
                  <span>{t.home.launchSuccess}</span>
                </div>
              ) : (
                <form onSubmit={handleFooterJoin} className="space-y-2">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="footer-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.home.emailPlaceholder}
                      className="w-full min-w-0 min-h-[44px] px-3.5 py-2 rounded-pill bg-white/10 border border-white/25 text-base sm:text-sm text-bg placeholder:text-bg/50 focus:outline-none focus:border-highlight"
                    />
                    <button
                      type="submit"
                      aria-label={t.home.joinLaunchList}
                      className="min-h-[44px] px-4 rounded-pill bg-accent hover:bg-accent/90 text-white text-sm font-medium inline-flex items-center justify-center shrink-0 transition"
                    >
                      <Send className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Payment Methods Row Above Copyright Line (Change 3) */}
        <div className="py-6 border-b border-white/15">
          <div className="w-full max-w-content mx-auto bg-bg rounded-card border border-line p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center gap-3 overflow-hidden">
            <span className="text-xs sm:text-sm font-semibold text-primary shrink-0 whitespace-nowrap">
              {t.common.payWith}
            </span>

            {/* Responsive container: horizontally scrollable strip at 56px height on mobile/tablet with subtle right-edge fade; sharp full-width on desktop */}
            <div className="relative flex-1 min-w-0">
              <div className="overflow-x-auto snap-x no-scrollbar lg:overflow-visible">
                <img
                  src="/images/payment-methods.png"
                  alt="Accepted payment methods"
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="82"
                  className="h-[56px] w-auto max-w-none lg:h-auto lg:w-full lg:max-h-[82px] lg:object-contain block snap-start select-none"
                />
              </div>
              {/* Subtle right-edge fade hint on mobile & tablet */}
              <div
                aria-hidden="true"
                className="lg:hidden pointer-events-none absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-l from-bg via-bg/75 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links (No student/demo disclaimers, Change 2) */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-bg/75">
          <p className="text-center md:text-left">{t.footer.copyright}</p>
          <div className="flex items-center gap-5">
            <Link to="/legal" className="hover:text-white underline underline-offset-4">
              {t.footer.privacy}
            </Link>
            <Link to="/legal#terms" className="hover:text-white underline underline-offset-4">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
