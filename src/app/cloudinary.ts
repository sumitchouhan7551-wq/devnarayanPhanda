// Cloudinary free-plan upload (unsigned preset). Both values are safe in frontend code.
// NEVER put your Cloudinary API secret anywhere in this project.
const CLOUD_NAME = 'fsbootdu';
const UPLOAD_PRESET = 'rjoc2gv9';

export const MAX_FILE_MB = 10;

// Shrink big phone photos in the browser first (faster upload on village mobile data)
async function shrink(file: File, maxSide = 1600): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  bmp.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('resize'))), 'image/jpeg', 0.85),
  );
}

// Throws Error('type' | 'size' | 'upload' | 'resize')
export async function uploadImage(file: File): Promise<string> {
  if (!/^image\/(jpe?g|png|webp)$/.test(file.type)) throw new Error('type');
  if (file.size > MAX_FILE_MB * 1024 * 1024) throw new Error('size');

  const body = new FormData();
  body.append('file', await shrink(file), 'photo.jpg');
  body.append('upload_preset', UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body,
  });
  if (!res.ok) throw new Error('upload');
  const data = await res.json();
  return data.secure_url as string;
}

// Ask Cloudinary for a smaller version (thumbnails load much faster).
// Non-Cloudinary links (old postimg photos) are returned unchanged.
export const sized = (url: string, width: number) =>
  url.includes('res.cloudinary.com')
    ? url.replace('/upload/', `/upload/w_${width},q_auto,f_auto/`)
    : url;
