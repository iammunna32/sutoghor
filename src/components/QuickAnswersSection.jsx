import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ScrollReveal } from './MotionPrimitives';
import { GradientLastWord } from './ShowcasePrimitives';

export function QuickAnswersSection() {
  const { lang, t } = useStore();
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = t.home.quickFaqs || [];

  return (
    <section className="py-10 lg:py-16 bg-bg-alt/40 border-y border-line">
      <div className="max-w-content mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span
                lang="en"
                className="font-english-body text-xs font-semibold uppercase tracking-widest text-accent block mb-1"
              >
                {t.home.quickAnswersEyebrow}
              </span>
              <h2
                lang={lang === 'bn' ? 'bn' : 'en'}
                className={`heading-2 ${
                  lang === 'bn' ? 'font-bangla-display' : 'font-english-display'
                }`}
              >
                <GradientLastWord text={t.home.quickAnswersTitle} />
              </h2>
            </div>

            <Link
              to="/delivery-faq#faq"
              className="link-turmeric text-sm self-start sm:self-auto"
            >
              <span>{t.home.seeAllQuestions}</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            </Link>
          </ScrollReveal>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `quick-faq-panel-${idx}`;
              const btnId = `quick-faq-btn-${idx}`;

              return (
                <div
                  key={item.q}
                  className="bg-bg border border-line rounded-card shadow-warm overflow-hidden"
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full min-h-[52px] px-5 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-bg-alt/40 transition-colors duration-200"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-primary leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-accent shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>

                  {/* Smooth zero-jank grid-template-rows + opacity transition */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      opacity: isOpen ? 1 : 0
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-xs sm:text-sm text-muted leading-relaxed border-t border-line/60 pt-3">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
