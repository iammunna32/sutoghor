import React, { useState } from 'react';
import {
  Upload,
  Trash2,
  Folder,
  Film,
  AlertTriangle,
  Copy,
  Check,
  Save
} from 'lucide-react';
import {
  type AdminSession,
  type MediaAsset,
  listMediaAssets,
  addMediaAsset,
  updateMediaAsset,
  deleteMediaAsset
} from '../lib/adminDataService';
import { validateAndProcessMedia } from '../lib/mediaProcessor';
import { hasPermission } from '../lib/permissions';

interface Props {
  session: AdminSession;
  lang: 'bn' | 'en';
  globalSearch: string;
}

export function AdminMediaPage({ session, lang, globalSearch }: Props) {
  const [assets, setAssets] = useState<MediaAsset[]>(listMediaAssets);
  const [folder, setFolder] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingAltId, setEditingAltId] = useState<string | null>(null);
  const [altDraft, setAltDraft] = useState<{ altEn: string; altBn: string }>({
    altEn: '',
    altBn: ''
  });
  const [statusMsg, setStatusMsg] = useState<{
    type: 'ok' | 'warn' | 'err';
    text: string;
  } | null>(null);

  const canWrite = hasPermission(session.role, 'media.write');
  const canDelete = hasPermission(session.role, 'media.delete');

  const folders = ['all', 'sarees', 'kantha', 'accessories', 'hero', 'general'];

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || !canWrite) return;
    for (const file of Array.from(fileList)) {
      const result = await validateAndProcessMedia(file);
      if (!result.ok) {
        setStatusMsg({ type: 'err', text: `${file.name}: ${result.error}` });
        continue;
      }
      const asset: MediaAsset = {
        id: `med_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        filename: file.name,
        folder: result.isVideo ? 'hero' : folder === 'all' ? 'general' : folder,
        url: result.previewUrl,
        mimeType: result.mimeType,
        sizeBytes: result.sizeBytes,
        width: result.width,
        height: result.height,
        altEn: file.name.replace(/\.[^.]+$/, ''),
        altBn: '',
        responsiveWidths: result.responsiveWidths,
        usageCount: 0,
        createdAt: new Date().toISOString()
      };
      addMediaAsset(session, asset);
      setStatusMsg(
        result.warning
          ? { type: 'warn', text: `${file.name}: ${result.warning}` }
          : {
              type: 'ok',
              text: `Uploaded ${file.name} (${result.width}×${result.height}px, WebP sizes: ${result.responsiveWidths.join(', ')}w).`
            }
      );
    }
    setAssets(listMediaAssets());
  };

  const handleCopyLink = async (asset: MediaAsset) => {
    const absoluteUrl = asset.url.startsWith('http') || asset.url.startsWith('data:')
      ? asset.url
      : `${window.location.origin}${asset.url}`;
    try {
      await navigator.clipboard.writeText(absoluteUrl);
      setCopiedId(asset.id);
      setStatusMsg({ type: 'ok', text: `Copied link for ${asset.filename}.` });
      setTimeout(() => setCopiedId((prev) => (prev === asset.id ? null : prev)), 2200);
    } catch {
      setStatusMsg({ type: 'warn', text: `Copy failed — link: ${absoluteUrl.slice(0, 60)}` });
    }
  };

  const handleStartEditAlt = (asset: MediaAsset) => {
    setEditingAltId(asset.id);
    setAltDraft({ altEn: asset.altEn || '', altBn: asset.altBn || '' });
  };

  const handleSaveAlt = (id: string) => {
    const res = updateMediaAsset(session, id, {
      altEn: altDraft.altEn.trim(),
      altBn: altDraft.altBn.trim()
    });
    if (res.ok) {
      setAssets(listMediaAssets());
      setEditingAltId(null);
      setStatusMsg({ type: 'ok', text: 'Alt text saved.' });
    }
  };

  const handleDelete = (id: string) => {
    const res = deleteMediaAsset(session, id);
    if (!res.ok) {
      setStatusMsg({ type: 'err', text: res.error || 'Could not delete file.' });
      return;
    }
    setAssets(listMediaAssets());
    setStatusMsg({ type: 'ok', text: 'Media file deleted.' });
  };

  const visible = assets.filter((a) => {
    if (folder !== 'all' && a.folder !== folder) return false;
    if (globalSearch.trim()) {
      const q = globalSearch.toLowerCase();
      return (
        a.filename.toLowerCase().includes(q) ||
        a.altEn.toLowerCase().includes(q) ||
        a.altBn.includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">
          {lang === 'bn' ? 'মিডিয়া লাইব্রেরি' : 'Media Library'}
        </h1>
        <p className="text-xs text-muted">
          Upload images (max 8 MB, auto WebP sizes) or MP4/WebM hero videos, copy media links, and set bilingual alt text.
        </p>
      </div>

      {statusMsg && (
        <div
          className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
            statusMsg.type === 'err'
              ? 'bg-accent/15 text-accent border-accent/30'
              : statusMsg.type === 'warn'
              ? 'bg-highlight/20 text-primary border-highlight'
              : 'bg-secondary/15 text-secondary border-secondary/30'
          }`}
        >
          {statusMsg.type === 'warn' && <AlertTriangle className="w-4 h-4 shrink-0" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {canWrite && (
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
          }}
          className="block p-6 rounded-card border-2 border-dashed border-primary/35 bg-bg-alt/50 hover:bg-bg-alt text-center cursor-pointer transition-colors"
        >
          <Upload className="w-7 h-7 mx-auto text-accent mb-2" />
          <p className="text-sm font-semibold text-primary">
            Drag & drop images or hero videos (MP4/WebM), or click to upload
          </p>
          <p className="text-xs text-muted mt-1">
            Images max 8 MB · Video warning above 3 MB · Width & height saved automatically
          </p>
          <input
            type="file"
            multiple
            accept="image/*,video/mp4,video/webm"
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
        </label>
      )}

      {/* Folder Filter */}
      <div className="flex flex-wrap gap-2">
        {folders.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFolder(f)}
            className={`min-h-[36px] px-3 py-1 rounded-pill text-xs font-semibold border inline-flex items-center gap-1.5 capitalize ${
              folder === f ? 'bg-primary text-bg border-primary' : 'bg-bg border-line text-ink'
            }`}
          >
            <Folder className="w-3.5 h-3.5" />
            <span>{f}</span>
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {visible.map((asset) => {
          const isEditingAlt = editingAltId === asset.id;
          return (
            <div
              key={asset.id}
              className="bg-bg border border-line rounded-card overflow-hidden shadow-warm flex flex-col"
            >
              <div className="aspect-[4/3] bg-bg-alt flex items-center justify-center overflow-hidden relative">
                {asset.mimeType.startsWith('video/') ? (
                  <div className="flex flex-col items-center text-primary gap-1">
                    <Film className="w-8 h-8 text-accent" />
                    <span className="text-[11px] font-semibold">Hero Video</span>
                  </div>
                ) : (
                  <img
                    src={asset.url}
                    alt={asset.altEn || asset.filename}
                    className="w-full h-full object-contain p-2"
                  />
                )}
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-pill bg-bg/90 border border-line text-[10px] font-semibold text-primary">
                  Used in {asset.usageCount}
                </span>
              </div>

              <div className="p-3.5 space-y-2.5 text-xs flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <p className="font-semibold text-primary truncate">{asset.filename}</p>
                  <p className="text-[11px] text-muted">
                    {asset.width}×{asset.height} · {Math.round(asset.sizeBytes / 1024)} KB
                  </p>
                  {!isEditingAlt && (
                    <p className="text-[11px] text-ink/80 line-clamp-2 pt-0.5">
                      <span className="text-muted">Alt:</span>{' '}
                      {asset.altEn || asset.altBn || (
                        <span className="italic text-muted">Not set</span>
                      )}
                    </p>
                  )}
                </div>

                {/* Inline Bilingual Alt Text Editor */}
                {isEditingAlt && canWrite && (
                  <div className="space-y-1.5 pt-1 border-t border-line">
                    <input
                      type="text"
                      value={altDraft.altEn}
                      onChange={(e) => setAltDraft({ ...altDraft, altEn: e.target.value })}
                      placeholder="Alt text (English)"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-bg-alt border border-line text-xs"
                    />
                    <input
                      type="text"
                      value={altDraft.altBn}
                      onChange={(e) => setAltDraft({ ...altDraft, altBn: e.target.value })}
                      placeholder="Alt টেক্সট (বাংলা)"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-bg-alt border border-line text-xs"
                    />
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleSaveAlt(asset.id)}
                        className="flex-1 py-1.5 rounded-lg bg-primary text-bg font-semibold inline-flex items-center justify-center gap-1"
                      >
                        <Save className="w-3 h-3" /> Save Alt
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingAltId(null)}
                        className="px-2.5 py-1.5 rounded-lg bg-bg-alt border border-line text-muted"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Action Buttons: Copy Link, Set Alt Text, Delete */}
                <div className="pt-2 border-t border-line flex flex-wrap items-center justify-between gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopyLink(asset)}
                    className="px-2.5 py-1 rounded-pill bg-bg-alt border border-line hover:border-primary text-[11px] font-semibold text-primary inline-flex items-center gap-1"
                  >
                    {copiedId === asset.id ? (
                      <>
                        <Check className="w-3 h-3 text-secondary" />
                        <span className="text-secondary">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  {canWrite && !isEditingAlt && (
                    <button
                      type="button"
                      onClick={() => handleStartEditAlt(asset)}
                      className="px-2.5 py-1 rounded-pill bg-bg-alt border border-line hover:border-primary text-[11px] font-semibold text-primary"
                    >
                      Set Alt Text
                    </button>
                  )}

                  {canDelete && (
                    <button
                      type="button"
                      onClick={() => handleDelete(asset.id)}
                      aria-label={`Delete ${asset.filename}`}
                      className="p-1.5 rounded-lg text-accent hover:bg-accent/10 ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
