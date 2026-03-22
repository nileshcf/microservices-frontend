/**
 * ProfilePage — Premium Nike-style user profile view + edit
 *
 * View mode:  Displays the user's full profile card with avatar, name,
 *             email, phone, roles, verification status, member-since.
 * Edit mode:  Inline form for updating username, name, phone, avatar URL.
 */

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { AppDispatch }    from '@/lib/redux/store';
import {
  selectUserProfile,
  selectProfileLoading,
  selectProfileUpdating,
  selectProfileUpdateError,
  fetchProfileThunk,
  updateProfileThunk,
} from '@/features/user';
import Button  from '@/components/ui/Button';
import Input   from '@/components/ui/Input';
import Spinner from '@/components/ui/Spinner';

// ── Icons ─────────────────────────────────────────────────────────────────────

const PenIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="m5.433 13.917 1.262-3.155A4 4 0 0 1 7.58 9.42l6.92-6.918a2.121 2.121 0 0 1 3 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 0 1-.65-.65Z" />
    <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0 0 10 3H4.75A2.75 2.75 0 0 0 2 5.75v9.5A2.75 2.75 0 0 0 4.75 18h9.5A2.75 2.75 0 0 0 17 15.25V10a.75.75 0 0 0-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5Z" />
  </svg>
);

const CheckBadge: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
  </svg>
);

const XCircle: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM8.28 7.22a.75.75 0 0 0-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 1 0 1.06 1.06L10 11.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L11.06 10l1.72-1.72a.75.75 0 0 0-1.06-1.06L10 8.94 8.28 7.22Z" clipRule="evenodd" />
  </svg>
);

const CalendarIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2Zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75Z" clipRule="evenodd" />
  </svg>
);

const PhoneIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 2.43 8.326 13.019 13.019 0 0 1 2 5V3.5Z" clipRule="evenodd" />
  </svg>
);

const MailIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
    <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
  </svg>
);

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year:  'numeric',
    month: 'long',
    day:   'numeric',
  });
}

function formatRole(role: string): string {
  return role.replace('ROLE_', '').charAt(0) + role.replace('ROLE_', '').slice(1).toLowerCase();
}

// ── Page ──────────────────────────────────────────────────────────────────────

const ProfilePage: React.FC = () => {
  const dispatch        = useDispatch<AppDispatch>();
  const profile         = useSelector(selectUserProfile);
  const isLoading       = useSelector(selectProfileLoading);
  const isUpdating      = useSelector(selectProfileUpdating);
  const updateError     = useSelector(selectProfileUpdateError);

  const [editing, setEditing]  = useState(false);
  const [form, setForm]        = useState({
    username:    '',
    name:        '',
    phoneNumber: '',
    avatarUrl:   '',
  });

  // Fetch profile if not loaded
  useEffect(() => {
    if (!profile && !isLoading) {
      dispatch(fetchProfileThunk());
    }
  }, [dispatch, profile, isLoading]);

  // Sync form when switching to edit mode
  useEffect(() => {
    if (profile && editing) {
      setForm({
        username:    profile.username ?? '',
        name:        profile.name ?? '',
        phoneNumber: profile.phoneNumber?.toString() ?? '',
        avatarUrl:   profile.avatarUrl ?? '',
      });
    }
  }, [editing, profile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    const payload: Record<string, unknown> = {};
    if (form.username    && form.username    !== profile?.username)     payload.username    = form.username;
    if (form.name        && form.name        !== profile?.name)         payload.name        = form.name;
    if (form.phoneNumber && form.phoneNumber !== profile?.phoneNumber?.toString()) payload.phoneNumber = Number(form.phoneNumber);
    if (form.avatarUrl   && form.avatarUrl   !== profile?.avatarUrl)    payload.avatarUrl   = form.avatarUrl;

    if (Object.keys(payload).length === 0) {
      setEditing(false);
      return;
    }

    const result = await dispatch(updateProfileThunk(payload));
    if (updateProfileThunk.fulfilled.match(result)) {
      setEditing(false);
    }
  };

  // ── Loading state ─────────────────────────────────────────────────────────
  if (isLoading || !profile) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spinner className="h-7 w-7 text-brand-400" />
      </div>
    );
  }

  const initial = (profile.name || profile.username || profile.email).charAt(0).toUpperCase();

  // ── View Mode ─────────────────────────────────────────────────────────────
  if (!editing) {
    return (
      <div className="mx-auto max-w-3xl animate-fade-up">

        {/* Header Card */}
        <div className="rounded-2xl border border-surface-border bg-white overflow-hidden">

          {/* Cover strip */}
          <div className="h-32 bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600" />

          {/* Avatar + name */}
          <div className="relative px-8 pb-8">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
              {/* Avatar */}
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-brand-950 text-3xl font-bold text-white shadow-card-lg">
                {initial}
              </div>

              <div className="flex-1 pt-2 sm:pb-1">
                <h2 className="text-2xl font-bold text-brand-950 leading-tight">
                  {profile.name || profile.username}
                </h2>
                <p className="text-sm text-ink-muted mt-0.5">@{profile.username}</p>
              </div>

              <Button
                size="sm"
                variant="secondary"
                leftIcon={<PenIcon />}
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </Button>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Email */}
          <div className="rounded-xl border border-surface-border bg-white p-5 flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-950">
              <MailIcon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">Email</p>
              <p className="mt-1 text-sm font-medium text-brand-950 truncate">{profile.email}</p>
            </div>
          </div>

          {/* Phone */}
          <div className="rounded-xl border border-surface-border bg-white p-5 flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-950">
              <PhoneIcon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">Phone</p>
              <p className="mt-1 text-sm font-medium text-brand-950">
                {profile.phoneNumber ?? '—'}
              </p>
            </div>
          </div>

          {/* Verification Status */}
          <div className="rounded-xl border border-surface-border bg-white p-5 flex items-start gap-4">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              profile.emailVerified
                ? 'bg-emerald-50 text-emerald-600'
                : 'bg-amber-50 text-amber-600'
            }`}>
              {profile.emailVerified
                ? <CheckBadge className="h-5 w-5" />
                : <XCircle className="h-5 w-5" />
              }
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">Email Status</p>
              <p className={`mt-1 text-sm font-semibold ${
                profile.emailVerified ? 'text-emerald-600' : 'text-amber-600'
              }`}>
                {profile.emailVerified ? 'Verified' : 'Not Verified'}
              </p>
            </div>
          </div>

          {/* Member Since */}
          <div className="rounded-xl border border-surface-border bg-white p-5 flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-950">
              <CalendarIcon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">Member Since</p>
              <p className="mt-1 text-sm font-medium text-brand-950">
                {formatDate(profile.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Roles */}
        <div className="mt-6 rounded-xl border border-surface-border bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-3">Roles</p>
          <div className="flex flex-wrap gap-2">
            {profile.roles.map((role) => (
              <span
                key={role}
                className="inline-flex items-center rounded-full bg-brand-950 px-4 py-1.5 text-xs font-semibold text-white tracking-wide uppercase"
              >
                {formatRole(role)}
              </span>
            ))}
          </div>
        </div>

        {/* Footer meta */}
        <p className="mt-4 text-center text-xs text-ink-subtle">
          Last updated {formatDate(profile.updatedAt)}
        </p>
      </div>
    );
  }

  // ── Edit Mode ─────────────────────────────────────────────────────────────
  return (
    <div className="mx-auto max-w-2xl animate-fade-up">
      <div className="rounded-2xl border border-surface-border bg-white p-8">

        {/* Avatar + heading */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-950 text-2xl font-bold text-white">
            {initial}
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-950">Edit Profile</h2>
            <p className="text-sm text-ink-muted">Update your personal information</p>
          </div>
        </div>

        {/* Error Banner */}
        {updateError && (
          <div className="mb-6 rounded-xl border border-accent/20 bg-accent-light px-4 py-3 text-sm text-accent font-medium">
            {updateError}
          </div>
        )}

        {/* Form Fields */}
        <div className="space-y-5">
          <Input
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Enter username"
          />
          <Input
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />
          <Input
            label="Phone Number"
            name="phoneNumber"
            type="tel"
            value={form.phoneNumber}
            onChange={handleChange}
            placeholder="e.g. 9876543210"
          />
          <Input
            label="Avatar URL"
            name="avatarUrl"
            value={form.avatarUrl}
            onChange={handleChange}
            placeholder="images/avatars/your-avatar.png"
            hint="Path to your avatar image"
          />
        </div>

        {/* Actions */}
        <div className="mt-8 flex items-center gap-3">
          <Button
            variant="primary"
            isLoading={isUpdating}
            onClick={handleSave}
          >
            Save Changes
          </Button>
          <Button
            variant="ghost"
            disabled={isUpdating}
            onClick={() => setEditing(false)}
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
