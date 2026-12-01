import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Download, ChevronLeft, ChevronRight } from 'lucide-react';

export interface ColumnDef<T> {
  key: string;
  label: string;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  render: (row: T) => React.ReactNode;
  className?: string;
}

interface AdminDataTableProps<T extends { id: string }> {
  rows: T[];
  columns: ColumnDef<T>[];
  selectedIds?: string[];
  onToggleSelect?: (id: string) => void;
  onToggleSelectAll?: (ids: string[]) => void;
  pageSize?: number;
  emptyText?: string;
  exportFilename?: string;
  exportHeaders?: string[];
  exportRow?: (row: T) => Array<string | number>;
}

export function exportCsv(
  filename: string,
  headers: string[],
  rows: Array<Array<string | number>>
) {
  const esc = (v: string | number) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminDataTable<T extends { id: string }>({
  rows,
  columns,
  selectedIds = [],
  onToggleSelect,
  onToggleSelectAll,
  pageSize = 10,
  emptyText = 'No records found.',
  exportFilename,
  exportHeaders,
  exportRow
}: AdminDataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string>('');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => {
    if (!sortKey) return rows;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return rows;
    return [...rows].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [rows, columns, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visible = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const allVisibleSelected =
    visible.length > 0 && visible.every((r) => selectedIds.includes(r.id));

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className="bg-bg border border-line rounded-card shadow-warm overflow-hidden">
      {exportFilename && exportHeaders && exportRow && (
        <div className="px-4 py-2.5 border-b border-line bg-bg-alt/50 flex items-center justify-between text-xs text-muted">
          <span>{sorted.length} total</span>
          <button
            type="button"
            onClick={() =>
              exportCsv(
                exportFilename,
                exportHeaders,
                sorted.map((r) => exportRow(r))
              )
            }
            className="inline-flex items-center gap-1.5 font-semibold text-primary hover:text-accent"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-line bg-bg-alt/70 text-primary">
              {onToggleSelect && (
                <th className="p-3 w-10">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={() =>
                      onToggleSelectAll?.(
                        allVisibleSelected ? [] : visible.map((v) => v.id)
                      )
                    }
                    aria-label="Select all visible rows"
                    className="w-4 h-4 accent-primary"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`p-3 font-semibold whitespace-nowrap ${col.className || ''}`}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex items-center gap-1 hover:text-accent"
                    >
                      <span>{col.label}</span>
                      <ArrowUpDown className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-line">
            {visible.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (onToggleSelect ? 1 : 0)}
                  className="p-8 text-center text-muted"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              visible.map((row) => (
                <tr key={row.id} className="hover:bg-bg-alt/35 transition-colors">
                  {onToggleSelect && (
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(row.id)}
                        onChange={() => onToggleSelect(row.id)}
                        aria-label={`Select row ${row.id}`}
                        className="w-4 h-4 accent-primary"
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className={`p-3 align-middle ${col.className || ''}`}>
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="px-4 py-3 border-t border-line flex items-center justify-between text-xs text-muted">
          <span>
            Page {safePage} / {totalPages}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="w-9 h-9 rounded-full border border-line flex items-center justify-center disabled:opacity-40 hover:bg-bg-alt"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="w-9 h-9 rounded-full border border-line flex items-center justify-center disabled:opacity-40 hover:bg-bg-alt"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
