import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageMeta } from '../components/PageMeta';
import { getPublishedCmsPageBySlug } from '../admin/lib/cmsService';

export function CustomCmsPage() {
  const { slug } = useParams();
  const { lang } = useStore();
  const page = slug ? getPublishedCmsPageBySlug(slug) : null;

  if (!page) {
    return (
      <div className="py-16 max-w-xl mx-auto px-4 text-center space-y-4">
        <h1 className="heading-2">{lang === 'bn' ? 'পাতাটি পাওয়া যায়নি' : 'Page not found'}</h1>
        <Link to="/" className="btn-primary">
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'bn' ? 'হোমে ফিরুন' : 'Back to home'}</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="animate-page-fade py-10 lg:py-16 max-w-3xl mx-auto px-4 md:px-6 space-y-6">
      <PageMeta
        title={lang === 'bn' ? page.seoTitleBn || page.titleBn : page.seoTitleEn || page.titleEn}
        description={lang === 'bn' ? page.seoDescBn : page.seoDescEn}
      />
      <h1 className="heading-1">{lang === 'bn' ? page.titleBn : page.titleEn}</h1>

      <div className="space-y-5">
        {page.blocks.map((blk) => {
          if (blk.type === 'heading') {
            return (
              <h2 key={blk.id} className="heading-3 pt-2">
                {lang === 'bn' ? blk.headingBn || blk.headingEn : blk.headingEn || blk.headingBn}
              </h2>
            );
          }
          if (blk.type === 'button') {
            return (
              <div key={blk.id}>
                <Link to={blk.buttonHref || '/shop'} className="btn-primary">
                  {lang === 'bn' ? blk.bodyBn || blk.bodyEn || 'সংগ্রহ দেখুন' : blk.bodyEn || 'Explore'}
                </Link>
              </div>
            );
          }
          return (
            <div
              key={blk.id}
              className="prose text-ink/90 leading-relaxed text-sm sm:text-base"
              dangerouslySetInnerHTML={{
                __html: lang === 'bn' ? blk.bodyBn || blk.bodyEn || '' : blk.bodyEn || blk.bodyBn || ''
              }}
            />
          );
        })}
      </div>
    </article>
  );
}
