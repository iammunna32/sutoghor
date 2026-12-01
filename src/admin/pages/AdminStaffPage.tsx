import React, { useState } from 'react';
import { UserPlus, Trash2, Check, X, Shield } from 'lucide-react';
import {
  type AdminSession,
  type StaffMember,
  listStaff,
  createStaffMember,
  updateStaffMember,
  deleteStaffMember
} from '../lib/adminDataService';
import {
  type StaffRole,
  type AdminPermission,
  ROLE_LABELS,
  hasPermission
} from '../lib/permissions';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
}

const MATRIX_ROWS: Array<{ perm: AdminPermission; label: string }> = [
  { perm: 'products.write', label: 'Create & edit products' },
  { perm: 'products.delete', label: 'Delete products' },
  { perm: 'media.write', label: 'Upload & manage media' },
  { perm: 'orders.write', label: 'Manage orders & status workflow' },
  { perm: 'stock.adjust', label: 'Update stock quantities' },
  { perm: 'settings.basic', label: 'Store details & policies' },
  { perm: 'settings.danger_zone', label: 'Pause orders / Maintenance mode' },
  { perm: 'staff.manage', label: 'Add, deactivate & delete staff' }
];

const ALL_ROLES: StaffRole[] = ['owner', 'manager', 'content_editor', 'order_handler'];

export function AdminStaffPage({ session, lang }: Props) {
  const [staff, setStaff] = useState<StaffMember[]>(() => listStaff(session));
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<StaffRole>('order_handler');
  const [tempPassword, setTempPassword] = useState('');
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  if (!hasPermission(session.role, 'staff.manage')) {
    return (
      <div className="p-6 rounded-card bg-accent/10 border border-accent/30 text-accent text-sm font-semibold">
        403 Forbidden — Only the Store Owner can manage staff accounts.
      </div>
    );
  }

  const refresh = () => setStaff(listStaff(session));

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    const res = await createStaffMember(session, {
      username,
      fullName,
      role,
      tempPassword
    });
    if (!res.ok) {
      setMsg({ type: 'err', text: res.error || 'Could not create staff.' });
      return;
    }
    setUsername('');
    setFullName('');
    setTempPassword('');
    refresh();
    setMsg({
      type: 'ok',
      text: 'Staff member created. They will be required to change their temporary password on first login.'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">
          {lang === 'bn' ? 'স্টাফ ও অনুমতি' : 'Staff & Permissions'}
        </h1>
        <p className="text-xs text-muted">
          Owner-only control. Every staff member signs in with Username + Password and must replace temporary passwords on first login.
        </p>
      </div>

      {msg && (
        <div
          className={`p-3 rounded-xl text-xs font-semibold border ${
            msg.type === 'err'
              ? 'bg-accent/15 text-accent border-accent/30'
              : 'bg-secondary/15 text-secondary border-secondary/30'
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* Add Staff Form */}
      <form
        onSubmit={handleCreate}
        className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-4 text-xs sm:text-sm"
      >
        <h2 className="font-display text-base font-semibold text-primary flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-accent" />
          <span>Add Staff Member</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            required
            placeholder="Username (e.g. nadia_orders)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
          />
          <input
            type="text"
            required
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as StaffRole)}
            className="min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
          >
            {ALL_ROLES.map((r) => (
              <option key={r} value={r}>
                {ROLE_LABELS[r][lang]}
              </option>
            ))}
          </select>
          <input
            type="password"
            required
            placeholder="Temp password (10+ chars)"
            value={tempPassword}
            onChange={(e) => setTempPassword(e.target.value)}
            className="min-h-[42px] px-3 rounded-xl bg-bg-alt border border-line"
          />
        </div>
        <button type="submit" className="btn-primary text-xs py-2 px-5 min-h-[40px]">
          Create Staff Account
        </button>
      </form>

      {/* Staff List */}
      <div className="bg-bg border border-line rounded-card overflow-hidden shadow-warm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-bg-alt border-b border-line text-primary">
                <th className="p-3">Staff</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {staff.map((m) => (
                <tr key={m.id}>
                  <td className="p-3">
                    <p className="font-semibold text-primary">{m.fullName}</p>
                    <p className="text-[11px] text-muted">@{m.username}</p>
                  </td>
                  <td className="p-3">
                    <select
                      disabled={m.id === session.userId}
                      value={m.role}
                      onChange={(e) => {
                        updateStaffMember(session, m.id, { role: e.target.value as StaffRole });
                        refresh();
                      }}
                      className="px-2.5 py-1 rounded-lg bg-bg-alt border border-line text-xs"
                    >
                      {ALL_ROLES.map((r) => (
                        <option key={r} value={r}>
                          {ROLE_LABELS[r][lang]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3">
                    <button
                      type="button"
                      disabled={m.id === session.userId}
                      onClick={() => {
                        updateStaffMember(session, m.id, { isActive: !m.isActive });
                        refresh();
                      }}
                      className={`px-2.5 py-0.5 rounded-pill text-[11px] font-semibold ${
                        m.isActive ? 'bg-secondary/15 text-secondary' : 'bg-accent/15 text-accent'
                      }`}
                    >
                      {m.isActive ? 'Active' : 'Deactivated'}
                    </button>
                  </td>
                  <td className="p-3">
                    {m.id !== session.userId && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete staff member @${m.username}?`)) {
                            deleteStaffMember(session, m.id);
                            refresh();
                          }
                        }}
                        aria-label={`Delete ${m.username}`}
                        className="p-2 text-accent hover:bg-accent/10 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Permissions Matrix */}
      <div className="bg-bg border border-line rounded-card p-5 shadow-warm space-y-3">
        <h2 className="font-display text-base font-semibold text-primary flex items-center gap-2">
          <Shield className="w-4 h-4 text-secondary" />
          <span>Permissions Matrix (Enforced by RLS & Server Guards)</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-bg-alt">
                <th className="p-2.5">Capability</th>
                {ALL_ROLES.map((r) => (
                  <th key={r} className="p-2.5 text-center">{ROLE_LABELS[r].en}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {MATRIX_ROWS.map((row) => (
                <tr key={row.perm}>
                  <td className="p-2.5 font-medium text-ink">{row.label}</td>
                  {ALL_ROLES.map((r) => (
                    <td key={r} className="p-2.5 text-center">
                      {hasPermission(r, row.perm) ? (
                        <Check className="w-4 h-4 text-secondary inline" />
                      ) : (
                        <X className="w-4 h-4 text-muted/40 inline" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
