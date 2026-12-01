import React, { useState } from 'react';
import { Star, Pin, Check, X, MessageSquare } from 'lucide-react';
import { type AdminSession } from '../lib/adminDataService';
import {
  type ReviewRecord,
  type InboxMessageRecord,
  listReviews,
  updateReview,
  listInboxMessages,
  updateInboxMessage
} from '../lib/operationsService';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
}

const REPLY_TEMPLATES = [
  'Thank you for reaching out to Suto Ghor! Our gifting team will prepare a custom quote within 24 hours.',
  'সুতো ঘরে যোগাযোগের জন্য ধন্যবাদ! আমাদের কাস্টম উপহার টিম ২৪ ঘণ্টার মধ্যে আপনার সাথে যোগাযোগ করবে।'
];

export function AdminReviewsMessagesPage({ session, lang }: Props) {
  const [reviews, setReviews] = useState<ReviewRecord[]>(listReviews);
  const [messages, setMessages] = useState<InboxMessageRecord[]>(listInboxMessages);
  const [tab, setTab] = useState<'reviews' | 'messages'>('reviews');

  const refresh = () => {
    setReviews(listReviews());
    setMessages(listInboxMessages());
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">
          {lang === 'bn' ? 'রিভিউ ও বার্তা ইনবক্স' : 'Reviews & Enquiries Inbox'}
        </h1>
        <p className="text-xs text-muted">Moderate customer reviews, pin testimonials to homepage, and handle contact/gift enquiries.</p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('reviews')}
          className={`min-h-[38px] px-4 py-1.5 rounded-pill text-xs font-semibold border ${
            tab === 'reviews' ? 'bg-primary text-bg border-primary' : 'bg-bg border-line'
          }`}
        >
          Reviews ({reviews.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('messages')}
          className={`min-h-[38px] px-4 py-1.5 rounded-pill text-xs font-semibold border ${
            tab === 'messages' ? 'bg-primary text-bg border-primary' : 'bg-bg border-line'
          }`}
        >
          Enquiries Inbox ({messages.length})
        </button>
      </div>

      {tab === 'reviews' ? (
        <div className="space-y-3">
          {reviews.map((rev) => (
            <div key={rev.id} className="p-4 rounded-card bg-bg border border-line shadow-warm space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-primary">{rev.reviewerName}</span>
                  <span className="text-muted ml-2">· {rev.city} · Product {rev.productId}</span>
                </div>
                <div className="flex items-center gap-1 text-highlight">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-ink leading-relaxed">{rev.commentEn}</p>
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-line">
                <button
                  type="button"
                  onClick={() => {
                    updateReview(session, rev.id, { status: 'approved' });
                    refresh();
                  }}
                  className={`px-3 py-1 rounded-pill font-semibold inline-flex items-center gap-1 ${
                    rev.status === 'approved' ? 'bg-secondary text-white' : 'bg-bg-alt border border-line'
                  }`}
                >
                  <Check className="w-3 h-3" /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateReview(session, rev.id, { status: 'rejected' });
                    refresh();
                  }}
                  className={`px-3 py-1 rounded-pill font-semibold inline-flex items-center gap-1 ${
                    rev.status === 'rejected' ? 'bg-accent text-white' : 'bg-bg-alt border border-line'
                  }`}
                >
                  <X className="w-3 h-3" /> Reject
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateReview(session, rev.id, { pinnedHomepage: !rev.pinnedHomepage });
                    refresh();
                  }}
                  className={`px-3 py-1 rounded-pill font-semibold inline-flex items-center gap-1 ${
                    rev.pinnedHomepage ? 'bg-highlight text-ink' : 'bg-bg-alt border border-line'
                  }`}
                >
                  <Pin className="w-3 h-3" /> {rev.pinnedHomepage ? 'Pinned to Homepage' : 'Pin'}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <div key={m.id} className="p-4 rounded-card bg-bg border border-line shadow-warm space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-accent" />
                  <span className="font-bold text-primary">{m.subject}</span>
                  <span className="px-2 py-0.5 rounded-pill bg-bg-alt border border-line text-[10px] uppercase">{m.type}</span>
                </div>
                <select
                  value={m.status}
                  onChange={(e) => {
                    updateInboxMessage(session, m.id, { status: e.target.value as InboxMessageRecord['status'] });
                    refresh();
                  }}
                  className="px-2.5 py-1 rounded-pill bg-bg-alt border border-line font-semibold"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
              <p className="text-muted">From: {m.senderName} ({m.contact})</p>
              <p className="text-ink">{m.body}</p>
              <div className="pt-2 border-t border-line space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {REPLY_TEMPLATES.map((tpl, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        updateInboxMessage(session, m.id, { internalNote: tpl, status: 'in_progress' });
                        refresh();
                      }}
                      className="px-2.5 py-1 rounded-lg bg-bg-alt border border-line text-[11px] hover:border-primary"
                    >
                      Use Template {i + 1}
                    </button>
                  ))}
                </div>
                {m.internalNote && (
                  <p className="p-2 rounded-lg bg-secondary/10 text-secondary">Note / Reply draft: {m.internalNote}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
