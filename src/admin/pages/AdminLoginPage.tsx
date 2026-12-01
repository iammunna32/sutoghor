import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, ShieldCheck, Globe, KeyRound } from 'lucide-react';
import { ShuttleLogoMark } from '../../components/Illustrations';
import {
  type AdminSession,
  hasAnyOwnerAccount,
  createInitialLocalOwner,
  loginAdmin,
  changeOwnPassword
} from '../lib/adminDataService';
import { isSupabaseConfigured } from '../lib/supabaseClient';

interface Props {
  lang: 'bn' | 'en';
  onToggleLang: () => void;
  onAuthenticated: (session: AdminSession) => void;
  pendingPasswordChangeSession?: AdminSession | null;
}

export function AdminLoginPage({
  lang,
  onToggleLang,
  onAuthenticated,
  pendingPasswordChangeSession = null
}: Props) {
  const [ownerExists, setOwnerExists] = useState(hasAnyOwnerAccount);
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotInfo, setShowForgotInfo] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const supabaseLive = isSupabaseConfigured();

  const handleFirstOwnerSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError(lang === 'bn' ? 'পাসওয়ার্ড দুটি মেলেনি।' : 'Passwords do not match.');
      return;
    }
    setSubmitting(true);
    const res = await createInitialLocalOwner({ username, fullName, password });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error || 'Could not create Owner account.');
      return;
    }
    setOwnerExists(true);
    setConfirmPassword('');
    const loginRes = await loginAdmin(username, password);
    if (loginRes.ok && loginRes.session) {
      onAuthenticated(loginRes.session);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await loginAdmin(username, password);
    setSubmitting(false);
    if (!res.ok || !res.session) {
      setError(res.error || 'Invalid username or password.');
      return;
    }
    onAuthenticated(res.session);
  };

  const handleForcePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingPasswordChangeSession) return;
    setError('');
    if (password !== confirmPassword) {
      setError(lang === 'bn' ? 'পাসওয়ার্ড দুটি মেলেনি।' : 'Passwords do not match.');
      return;
    }
    setSubmitting(true);
    const res = await changeOwnPassword(pendingPasswordChangeSession, password);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error || 'Could not update password.');
      return;
    }
    onAuthenticated({ ...pendingPasswordChangeSession, mustChangePassword: false });
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col justify-center items-center px-4 py-10">
      <div className="w-full max-w-md space-y-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <ShuttleLogoMark className="w-9 h-9" />
            <div>
              <div className="flex items-baseline gap-2">
                <span lang="bn" className="font-bangla-display text-2xl text-primary leading-[1.3]">
                  সুতো ঘর
                </span>
                <span lang="en" className="font-english-body text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Suto Ghor
                </span>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-accent block">
                Admin Portal
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={onToggleLang}
            className="min-h-[40px] px-3.5 py-1.5 rounded-pill border border-line bg-bg-alt text-xs font-semibold text-primary inline-flex items-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'EN' : 'বাংলা'}</span>
          </button>
        </div>

        <div className="bg-bg-alt/70 border border-line rounded-card p-6 sm:p-8 shadow-warm-lg space-y-5">
          {pendingPasswordChangeSession ? (
            <form onSubmit={handleForcePasswordChange} className="space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <KeyRound className="w-5 h-5 text-accent" />
                <h1 className="font-display text-xl font-bold">
                  {lang === 'bn' ? 'নতুন পাসওয়ার্ড সেট করুন' : 'Set Your New Password'}
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-muted">
                {lang === 'bn'
                  ? 'প্রথমবার লগইনের জন্য অনুগ্রহ করে অন্তত ১০ অক্ষরের শক্তিশালী পাসওয়ার্ড দিন।'
                  : 'Your temporary password must be replaced with a strong password (min 10 chars, upper, lower, number).'}
              </p>
              {error && (
                <div role="alert" className="p-3 rounded-xl bg-accent/15 text-accent text-xs font-semibold">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-primary mb-1">
                  {lang === 'bn' ? 'নতুন পাসওয়ার্ড' : 'New Password'}
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-h-[46px] px-4 rounded-xl bg-bg border border-line text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-primary mb-1">
                  {lang === 'bn' ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full min-h-[46px] px-4 rounded-xl bg-bg border border-line text-ink"
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {lang === 'bn' ? 'পাসওয়ার্ড সংরক্ষণ করুন' : 'Save Password & Continue'}
              </button>
            </form>
          ) : !ownerExists && !supabaseLive ? (
            <form onSubmit={handleFirstOwnerSetup} className="space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <h1 className="font-display text-xl font-bold">
                  {lang === 'bn' ? 'প্রথম ওনার অ্যাকাউন্ট তৈরি করুন' : 'First-Time Owner Setup'}
                </h1>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                {lang === 'bn'
                  ? 'কোনো ডিফল্ট পাসওয়ার্ড নেই। লোকাল অ্যাডমিন শুরু করতে আপনার নিজের ইউজারনেম ও শক্তিশালী পাসওয়ার্ড (কমপক্ষে ১০ অক্ষর) তৈরি করুন।'
                  : 'No default credentials exist. Create your Owner username and strong password (min 10 chars, upper, lower, number) to initialize the admin panel.'}
              </p>

              {error && (
                <div role="alert" className="p-3 rounded-xl bg-accent/15 text-accent text-xs font-semibold">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="setup-username" className="block text-xs font-semibold text-primary mb-1">
                  {lang === 'bn' ? 'ইউজারনেম' : 'Username'}
                </label>
                <input
                  id="setup-username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. sutoghor_owner"
                  className="w-full min-h-[46px] px-4 rounded-xl bg-bg border border-line text-ink"
                />
              </div>
              <div>
                <label htmlFor="setup-fullname" className="block text-xs font-semibold text-primary mb-1">
                  {lang === 'bn' ? 'পূর্ণ নাম' : 'Full Name'}
                </label>
                <input
                  id="setup-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full min-h-[46px] px-4 rounded-xl bg-bg border border-line text-ink"
                />
              </div>
              <div>
                <label htmlFor="setup-password" className="block text-xs font-semibold text-primary mb-1">
                  {lang === 'bn' ? 'পাসওয়ার্ড (কমপক্ষে ১০ অক্ষর)' : 'Password (min 10 chars)'}
                </label>
                <div className="relative">
                  <input
                    id="setup-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full min-h-[46px] pl-4 pr-11 rounded-xl bg-bg border border-line text-ink"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-muted"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label htmlFor="setup-confirm" className="block text-xs font-semibold text-primary mb-1">
                  {lang === 'bn' ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}
                </label>
                <input
                  id="setup-confirm"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full min-h-[46px] px-4 rounded-xl bg-bg border border-line text-ink"
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {lang === 'bn' ? 'ওনার অ্যাকাউন্ট তৈরি করুন' : 'Create Owner Account'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <Lock className="w-5 h-5 text-accent" />
                <h1 className="font-display text-xl font-bold">
                  {lang === 'bn' ? 'স্টাফ লগইন' : 'Staff Sign In'}
                </h1>
              </div>

              {error && (
                <div role="alert" className="p-3 rounded-xl bg-accent/15 text-accent text-xs font-semibold">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="admin-username" className="block text-xs font-semibold text-primary mb-1">
                  {lang === 'bn' ? 'ইউজারনেম' : 'Username'}
                </label>
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="username"
                  className="w-full min-h-[46px] px-4 rounded-xl bg-bg border border-line text-ink"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-xs font-semibold text-primary mb-1">
                  {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full min-h-[46px] pl-4 pr-11 rounded-xl bg-bg border border-line text-ink"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-muted"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting
                  ? lang === 'bn'
                    ? 'যাচাই করা হচ্ছে...'
                    : 'Signing in...'
                  : lang === 'bn'
                  ? 'লগইন করুন'
                  : 'Sign In'}
              </button>

              <div className="pt-1 text-center">
                <button
                  type="button"
                  onClick={() => setShowForgotInfo((v) => !v)}
                  className="text-xs font-semibold text-primary hover:text-accent underline underline-offset-4"
                >
                  {lang === 'bn' ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}
                </button>
                {showForgotInfo && (
                  <p className="mt-2 p-3 rounded-xl bg-bg border border-line text-xs text-muted text-left">
                    {lang === 'bn'
                      ? 'স্টাফ পাসওয়ার্ড রিসেট করার জন্য স্টোরের মালিক (Owner)-এর সাথে যোগাযোগ করুন। তিনি Staff প্যানেল থেকে নতুন অস্থায়ী পাসওয়ার্ড সেট করে দেবেন।'
                      : 'Staff passwords are reset securely by the Store Owner from the Staff panel, which issues a one-time temporary password.'}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>

        <p className="text-center text-[11px] text-muted">
          {supabaseLive
            ? 'Connected to Supabase Auth & Postgres RLS'
            : 'Local preview mode · Connect Supabase via .env for cloud sync'}
        </p>
      </div>
    </div>
  );
}
