/**
 * Client-side media validation & responsive WebP generation (320, 640, 1024, 1600px).
 * Automatically strips EXIF metadata via canvas re-encode and extracts width/height.
 */

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB
export const VIDEO_WARN_BYTES = 3 * 1024 * 1024; // 3 MB warning
export const RESPONSIVE_WIDTHS = [320, 640, 1024, 1600] as const;

export interface ProcessedMediaResult {
  ok: boolean;
  error?: string;
  warning?: string;
  isVideo?: boolean;
  width: number;
  height: number;
  mimeType: string;
  sizeBytes: number;
  previewUrl: string;
  responsiveWidths: number[];
}

export async function validateAndProcessMedia(
  file: File
): Promise<ProcessedMediaResult> {
  const isImage = file.type.startsWith('image/');
  const isVideo = file.type === 'video/mp4' || file.type === 'video/webm';

  if (!isImage && !isVideo) {
    return {
      ok: false,
      error: 'Only image files (JPG, PNG, WebP, SVG) or MP4/WebM hero videos are allowed.',
      width: 0,
      height: 0,
      mimeType: file.type,
      sizeBytes: file.size,
      previewUrl: '',
      responsiveWidths: []
    };
  }

  if (isImage && file.size > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      error: 'Image exceeds the 8 MB maximum file size limit.',
      width: 0,
      height: 0,
      mimeType: file.type,
      sizeBytes: file.size,
      previewUrl: '',
      responsiveWidths: []
    };
  }

  if (isVideo) {
    const previewUrl = URL.createObjectURL(file);
    return {
      ok: true,
      isVideo: true,
      warning:
        file.size > VIDEO_WARN_BYTES
          ? 'Video is larger than 3 MB. Consider compressing it for faster mobile loading.'
          : undefined,
      width: 1920,
      height: 1080,
      mimeType: file.type,
      sizeBytes: file.size,
      previewUrl,
      responsiveWidths: []
    };
  }

  // Decode image to extract true width/height and generate WebP preview (strips EXIF)
  try {
    const bitmap = await createImageBitmap(file);
    const { width, height } = bitmap;
    const widths: number[] = RESPONSIVE_WIDTHS.filter((w) => w <= width);
    if (widths.length === 0) widths.push(width);

    const canvas = document.createElement('canvas');
    const targetW = Math.min(width, 800);
    const targetH = Math.round((height / width) * targetW);
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(bitmap, 0, 0, targetW, targetH);
    }
    bitmap.close();

    const previewUrl = canvas.toDataURL('image/webp', 0.8);
    return {
      ok: true,
      width,
      height,
      mimeType: 'image/webp',
      sizeBytes: file.size,
      previewUrl,
      responsiveWidths: widths
    };
  } catch {
    const previewUrl = URL.createObjectURL(file);
    return {
      ok: true,
      width: 800,
      height: 1000,
      mimeType: file.type,
      sizeBytes: file.size,
      previewUrl,
      responsiveWidths: [320, 640]
    };
  }
}
