import { GUIDE_PDF_FILENAME, GUIDE_PDF_PATH } from './guideContent';

const PDF_MAGIC_BYTES = [0x25, 0x50, 0x44, 0x46, 0x2d] as const; // %PDF-

export function isValidPdfBuffer(bytes: Uint8Array): boolean {
  if (bytes.length < PDF_MAGIC_BYTES.length) return false;
  for (let i = 0; i < PDF_MAGIC_BYTES.length; i++) {
    if (bytes[i] !== PDF_MAGIC_BYTES[i]) return false;
  }
  return true;
}

async function fetchValidPdfBuffer(url: string): Promise<ArrayBuffer | null> {
  try {
    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      headers: { Accept: 'application/pdf' },
    });
    if (!response.ok) return null;
    const arrayBuffer = await response.arrayBuffer();
    return isValidPdfBuffer(new Uint8Array(arrayBuffer)) ? arrayBuffer : null;
  } catch {
    return null;
  }
}

export async function downloadGuidePdf(): Promise<void> {
  const endpoints = ['/api/guide-pdf', GUIDE_PDF_PATH];
  let validBuffer: ArrayBuffer | null = null;

  for (const url of endpoints) {
    validBuffer = await fetchValidPdfBuffer(url);
    if (validBuffer) break;
  }

  if (!validBuffer) {
    throw new Error('Berkas PDF gagal dimuat. Silakan coba beberapa saat lagi.');
  }

  const blob = new Blob([validBuffer], { type: 'application/pdf' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = GUIDE_PDF_FILENAME;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
}
