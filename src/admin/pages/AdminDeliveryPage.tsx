import React, { useMemo, useState } from 'react';
import { Truck } from 'lucide-react';
import { type AdminSession } from '../lib/adminDataService';
import {
  type DeliveryZoneRecord,
  listDeliveryZones,
  saveDeliveryZone
} from '../lib/operationsService';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
}

export function AdminDeliveryPage({ session, lang }: Props) {
  const [zones, setZones] = useState<DeliveryZoneRecord[]>(listDeliveryZones);
  const [search, setSearch] = useState('');
  const [division, setDivision] = useState('all');
  const [toast, setToast] = useState('');

  const divisions = useMemo(
    () => Array.from(new Set(zones.map((z) => z.divisionEn))),
    [zones]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return zones.filter((z) => {
      if (division !== 'all' && z.divisionEn !== division) return false;
      if (!q) return true;
      return `${z.districtEn} ${z.districtBn} ${z.divisionEn}`.toLowerCase().includes(q);
    });
  }, [zones, search, division]);

  const updateZone = (z: DeliveryZoneRecord) => {
    const res = saveDeliveryZone(session, z);
    if (res.ok) {
      setZones(listDeliveryZones());
      setToast(`Saved ${z.districtEn} delivery zone.`);
      setTimeout(() => setToast(''), 2400);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary flex items-center gap-2">
          <Truck className="w-6 h-6 text-accent" />
          <span>{lang === 'bn' ? '৬৪ জেলার ডেলিভারি জোন' : 'Delivery Zones (All 64 Districts)'}</span>
        </h1>
        <p className="text-xs text-muted">
          Configure delivery charge, estimated working days, free-delivery threshold (default ৳3,000), and COD availability per district.
        </p>
      </div>

      {toast && (
        <div className="p-3 rounded-xl bg-secondary/15 border border-secondary text-secondary text-xs font-semibold">
          {toast}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search 64 districts..."
          className="min-h-[40px] px-3.5 rounded-pill bg-bg border border-line text-xs flex-1 max-w-xs"
        />
        <select
          value={division}
          onChange={(e) => setDivision(e.target.value)}
          className="min-h-[40px] px-3 rounded-pill bg-bg border border-line text-xs"
        >
          <option value="all">All 8 Divisions ({zones.length})</option>
          {divisions.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      <div className="bg-bg border border-line rounded-card overflow-x-auto shadow-warm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-bg-alt border-b border-line text-primary">
              <th className="p-3">District</th>
              <th className="p-3">Charge (৳)</th>
              <th className="p-3">Days (Min–Max)</th>
              <th className="p-3">Free Over (৳)</th>
              <th className="p-3">COD</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.map((z) => (
              <tr key={z.districtId}>
                <td className="p-3">
                  <p className="font-semibold text-primary">{z.districtEn} · {z.districtBn}</p>
                  <p className="text-[10px] text-muted">{z.divisionEn}</p>
                </td>
                <td className="p-3">
                  <input
                    type="number"
                    min={0}
                    defaultValue={z.charge}
                    onBlur={(e) => updateZone({ ...z, charge: Number(e.target.value) })}
                    className="w-20 px-2 py-1 rounded bg-bg-alt border border-line"
                  />
                </td>
                <td className="p-3 whitespace-nowrap">
                  <input
                    type="number"
                    min={1}
                    max={14}
                    defaultValue={z.minDays}
                    onBlur={(e) => updateZone({ ...z, minDays: Number(e.target.value) })}
                    className="w-12 px-1.5 py-1 rounded bg-bg-alt border border-line mr-1"
                  />
                  –
                  <input
                    type="number"
                    min={1}
                    max={21}
                    defaultValue={z.maxDays}
                    onBlur={(e) => updateZone({ ...z, maxDays: Number(e.target.value) })}
                    className="w-12 px-1.5 py-1 rounded bg-bg-alt border border-line ml-1"
                  />
                </td>
                <td className="p-3">
                  <input
                    type="number"
                    min={0}
                    defaultValue={z.freeThreshold}
                    onBlur={(e) => updateZone({ ...z, freeThreshold: Number(e.target.value) })}
                    className="w-24 px-2 py-1 rounded bg-bg-alt border border-line"
                  />
                </td>
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={z.codAvailable}
                    onChange={(e) => updateZone({ ...z, codAvailable: e.target.checked })}
                    className="w-4 h-4 accent-secondary"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
