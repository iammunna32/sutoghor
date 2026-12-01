import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, MapPin, Clock, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { formatNumber } from '../data/translations';
import { EmptyStateIllustration } from './Illustrations';

const RECENT_SEARCH_KEY = 'sutoghor_recent_searches';

function loadRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_SEARCH_KEY);
    return raw ? JSON.parse(raw).slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(term) {
  const clean = term.trim();
  if (!clean) return loadRecentSearches();
  const prev = loadRecentSearches().filter(
    (s) => s.toLowerCase() !== clean.toLowerCase()
  );
  const next = [clean, ...prev].slice(0, 5);
  try {
    localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

/* Lightweight 1-edit typo-tolerant word match (no external library) */
function isTypoTolerantMatch(word, token) {
  if (word.includes(token)) return true;
  if (token.length < 4 || Math.abs(word.length - token.length) > 1) return false;
  let diffs = 0;
  let i = 0;
  let j = 0;
  while (i < word.length && j < token.length) {
    if (word[i] === token[j]) {
      i++;
      j++;
    } else {
      diffs++;
      if (diffs > 1) return false;
      if (word.length > token.length) i++;
      else if (token.length > word.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  return true;
}

function HighlightMatch({ text, query }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-highlight/45 text-primary rounded px-0.5">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export function SearchOverlay({ onClose }) {
  const { lang, t, formatPrice, products: PRODUCTS } = useStore();
  const navigate = useNavigate();

  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState(loadRecentSearches);
  const [activeIdx, setActiveIdx] = useState(-1);

  const inputRef = useRef(null);

  // Build search index lazily only when this overlay mounts
  const searchIndex = useMemo(() => {
    return PRODUCTS.map((p) => {
      const fields = [
        p.name.en,
        p.name.bn,
        p.origin?.regionName?.en || '',
        p.origin?.regionName?.bn || '',
        p.origin?.craft?.en || '',
        p.origin?.craft?.bn || '',
        p.category,
        p.subcategoryName?.en || '',
        p.subcategoryName?.bn || '',
        p.badge,
        ...(p.tags || [])
      ];
      const text = fields.join(' ').toLowerCase();
      return {
        product: p,
        text,
        words: text.split(/\s+/).filter(Boolean)
      };
    });
  }, [PRODUCTS]);

  // Debounce input by 150ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(rawQuery.trim());
      setActiveIdx(-1);
    }, 150);
    return () => clearTimeout(timer);
  }, [rawQuery]);

  // Escape to close
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const so = t.home.searchOverlay;

  const popularItems = useMemo(
    () => [
      { label: lang === 'bn' ? 'কাঁথা শাড়ি' : 'Kantha', q: 'kantha' },
      { label: lang === 'bn' ? 'টাঙ্গাইল তাঁত' : 'Tangail', q: 'tangail' },
      { label: lang === 'bn' ? 'রাজশাহী সিল্ক' : 'Rajshahi Silk', q: 'rajshahi' }
    ],
    [lang]
  );

  const matchedProducts = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const entry of searchIndex) {
      let score = 0;
      let matchedAll = true;
      for (const tok of tokens) {
        if (entry.text.includes(tok)) {
          score += 3;
          if (
            entry.product.name.en.toLowerCase().includes(tok) ||
            entry.product.name.bn.includes(tok)
          ) {
            score += 4;
          }
        } else if (entry.words.some((w) => isTypoTolerantMatch(w, tok))) {
          score += 1;
        } else {
          matchedAll = false;
          break;
        }
      }
      if (matchedAll && score > 0) {
        scored.push({ product: entry.product, score });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 6).map((s) => s.product);
  }, [debouncedQuery, searchIndex]);

  const matchedCategories = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) return CATEGORIES.slice(0, 3);
    return CATEGORIES.filter(
      (c) =>
        c.name.en.toLowerCase().includes(q) ||
        c.name.bn.includes(q) ||
        c.slug.includes(q)
    ).slice(0, 3);
  }, [debouncedQuery]);

  const handleSubmitSearch = (queryStr) => {
    const clean = queryStr.trim();
    if (!clean) return;
    setRecentSearches(saveRecentSearch(clean));
    onClose();
    navigate(`/shop?q=${encodeURIComponent(clean)}`);
  };

  const handleClearRecent = () => {
    try {
      localStorage.removeItem(RECENT_SEARCH_KEY);
    } catch {
      // ignore
    }
    setRecentSearches([]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) =>
        matchedProducts.length > 0 ? (prev + 1) % matchedProducts.length : -1
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) =>
        matchedProducts.length > 0
          ? (prev - 1 + matchedProducts.length) % matchedProducts.length
          : -1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIdx >= 0 && matchedProducts[activeIdx]) {
        const chosen = matchedProducts[activeIdx];
        setRecentSearches(saveRecentSearch(rawQuery || chosen.name[lang]));
        onClose();
        navigate(`/product/${chosen.id}`);
      } else {
        handleSubmitSearch(rawQuery);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search products and craft regions"
      className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-16 px-4"
    >
      <div
        className="fixed inset-0 bg-ink/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-2xl bg-bg border border-line rounded-card shadow-warm-lg p-5 sm:p-6 z-10 max-h-[84vh] overflow-y-auto animate-modal-in">
        {/* Search Input Row */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-line">
          <div className="relative flex-1">
            <Search
              className="w-5 h-5 text-primary absolute left-3.5 top-1/2 -translate-y-1/2"
              strokeWidth={1.5}
            />
            <input
              ref={inputRef}
              type="search"
              autoFocus
              value={rawQuery}
              onChange={(e) => setRawQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.nav.searchPlaceholder}
              aria-label={t.nav.searchPlaceholder}
              className="w-full min-h-[46px] pl-11 pr-4 py-2 rounded-pill bg-bg-alt border border-line text-base text-ink placeholder:text-muted focus:outline-none focus:border-primary"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="w-11 h-11 rounded-full flex items-center justify-center text-primary hover:bg-bg-alt shrink-0"
          >
            <X className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>

        {/* Empty State: Recent Searches (up to 5) + Popular Searches (3) */}
        {!debouncedQuery && (
          <div className="mt-4 space-y-4">
            {recentSearches.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-muted inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{so.recentLabel}</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleClearRecent}
                    className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{so.clearRecent}</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setRawQuery(term)}
                      className="min-h-[36px] px-3.5 py-1 rounded-pill bg-bg-alt hover:bg-primary hover:text-bg text-xs font-medium text-primary border border-line transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <span className="text-xs font-semibold text-muted block mb-2">
                {so.popularLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {popularItems.map((pill) => (
                  <button
                    key={pill.q}
                    type="button"
                    onClick={() => setRawQuery(pill.q)}
                    className="min-h-[36px] px-3.5 py-1 rounded-pill bg-primary/10 hover:bg-primary hover:text-bg text-xs font-semibold text-primary transition-colors"
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Matching Categories (up to 3) */}
        {matchedCategories.length > 0 && (
          <div className="mt-5">
            <h4 className="text-xs font-semibold text-muted mb-2">
              {so.categoriesLabel}
            </h4>
            <div className="flex flex-wrap gap-2">
              {matchedCategories.map((cat) => {
                const count = PRODUCTS.filter(
                  (p) => p.categorySlug === cat.slug
                ).length;
                return (
                  <Link
                    key={cat.slug}
                    to={`/shop/${cat.slug}`}
                    onClick={onClose}
                    className="min-h-[36px] px-3.5 py-1.5 rounded-pill bg-bg-alt hover:bg-primary hover:text-bg border border-line text-xs font-semibold text-primary inline-flex items-center transition-colors"
                  >
                    <HighlightMatch text={cat.name[lang]} query={debouncedQuery} />{' '}
                    ({formatNumber(count, lang)})
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Live Product Suggestions (up to 6) */}
        {debouncedQuery && (
          <div className="mt-5">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-semibold text-muted">
                {so.productsLabel} ({formatNumber(matchedProducts.length, lang)})
              </h4>
              <button
                type="button"
                onClick={() => handleSubmitSearch(debouncedQuery)}
                className="text-xs font-semibold text-accent hover:underline"
              >
                {so.enterHint} →
              </button>
            </div>

            {matchedProducts.length === 0 ? (
              <div className="py-7 text-center space-y-3">
                <EmptyStateIllustration className="w-20 h-20 mx-auto" />
                <p className="font-display text-base font-semibold text-primary">
                  {so.noResultsTitle}
                </p>
                <p className="text-xs sm:text-sm text-muted max-w-sm mx-auto">
                  {so.noResultsDesc}
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/shop/${cat.slug}`}
                      onClick={onClose}
                      className="min-h-[36px] px-3.5 py-1.5 rounded-pill bg-primary text-bg text-xs font-semibold inline-flex items-center"
                    >
                      {cat.name[lang]}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {matchedProducts.map((p, idx) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    onClick={() => {
                      setRecentSearches(saveRecentSearch(debouncedQuery));
                      onClose();
                    }}
                    className={`min-w-0 flex items-center gap-3 p-2.5 rounded-xl border transition-colors ${
                      idx === activeIdx
                        ? 'bg-primary/10 border-primary'
                        : 'bg-bg-alt/70 hover:bg-bg-alt border-line'
                    }`}
                  >
                    <img
                      src={p.images[0]}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="w-14 h-16 object-cover rounded-lg border border-line bg-bg-alt shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-muted font-medium inline-flex items-center gap-1 max-w-full">
                        <MapPin className="w-3 h-3 text-accent shrink-0" />
                        <span className="truncate">
                          <HighlightMatch
                            text={p.origin.regionName[lang]}
                            query={debouncedQuery}
                          />
                        </span>
                      </p>
                      <p className="font-display text-sm font-semibold text-primary truncate">
                        <HighlightMatch
                          text={p.name[lang]}
                          query={debouncedQuery}
                        />
                      </p>
                      <p className="text-xs font-bold text-ink mt-0.5">
                        {formatPrice(p.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
