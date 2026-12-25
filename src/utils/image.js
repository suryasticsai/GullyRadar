/** Center-crops any image file to a square JPEG data URL. */
export function cropSquareImage(file, size = 512, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        const cv = document.createElement('canvas');
        cv.width = size;
        cv.height = size;
        const ctx = cv.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
        resolve(cv.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/** Downscales a snap photo while keeping aspect ratio (max dimension). */
export function compressSnapImage(file, maxDim = 480, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const cv = document.createElement('canvas');
        cv.width = w;
        cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(cv.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function defaultPhotoAdjust() {
  return { zoom: 1, x: 0, y: 0, rotate: 0 };
}

export function normalizePhotoAdjust(a) {
  const src = a || {};
  const zoom = Math.min(3, Math.max(1, Number(src.zoom) || 1));
  const x = Math.min(1, Math.max(-1, Number(src.x) || 0));
  const y = Math.min(1, Math.max(-1, Number(src.y) || 0));
  const rotate = ((Math.round((Number(src.rotate) || 0) / 90) * 90) % 360 + 360) % 360;
  return { zoom, x, y, rotate };
}

/** Reads a File/Blob into a data URL (used by the upload editors). */
export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) { reject(new Error('No file')); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image'));
    reader.onload = () => resolve(String(reader.result || ''));
    reader.readAsDataURL(file);
  });
}

/**
 * Bakes pan/zoom/rotation adjustments into a compressed JPEG data URL.
 * `square` produces a square cover crop (profile/lane/post); otherwise the
 * longest edge is limited to maxDim. Works with legacy data URLs too.
 */
export function renderAdjustedPhoto(input, options = {}) {
  const opts = {
    square: false,
    size: 512,
    maxDim: 720,
    quality: 0.74,
    ...options,
  };
  const dataUrl = typeof input === 'string' ? input : (input?.dataUrl || input?.src || '');
  const rawAdjust = typeof input === 'object' ? input?.adjust : null;
  const adjust = normalizePhotoAdjust(rawAdjust);
  return new Promise((resolve, reject) => {
    if (!dataUrl) { reject(new Error('No image to process')); return; }
    const img = new Image();
    img.onerror = () => reject(new Error('Invalid image file'));
    img.onload = () => {
      try {
        const sw = img.naturalWidth || img.width || 1;
        const sh = img.naturalHeight || img.height || 1;
        const rad = adjust.rotate * Math.PI / 180;
        const cos = Math.abs(Math.cos(rad));
        const sin = Math.abs(Math.sin(rad));
        const rw = sw * cos + sh * sin;
        const rh = sw * sin + sh * cos;
        let outW;
        let outH;
        let fit;
        if (opts.square) {
          outW = opts.size;
          outH = opts.size;
          fit = Math.max(outW / rw, outH / rh);
        } else {
          const scale = Math.min(1, opts.maxDim / Math.max(rw, rh));
          outW = Math.max(1, Math.round(rw * scale));
          outH = Math.max(1, Math.round(rh * scale));
          fit = Math.min(outW / rw, outH / rh);
        }
        const cv = document.createElement('canvas');
        cv.width = outW;
        cv.height = outH;
        const ctx = cv.getContext('2d');
        ctx.fillStyle = '#0b1220';
        ctx.fillRect(0, 0, outW, outH);
        ctx.imageSmoothingQuality = 'high';
        ctx.translate(outW / 2 + adjust.x * outW * 0.5, outH / 2 + adjust.y * outH * 0.5);
        ctx.rotate(rad);
        ctx.scale(adjust.zoom * fit, adjust.zoom * fit);
        ctx.drawImage(img, -sw / 2, -sh / 2, sw, sh);
        resolve(cv.toDataURL('image/jpeg', opts.quality));
      } catch (err) {
        reject(err);
      }
    };
    img.src = dataUrl;
  });
}

/** Packs a single legacy file into a queue item accepted by the uploader. */
export async function photoItemFromFile(file, id = '') {
  const dataUrl = await readFileAsDataUrl(file);
  return {
    id: id || `ph-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    name: file?.name || 'photo.jpg',
    dataUrl,
    adjust: defaultPhotoAdjust(),
  };
}
