import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  GUIDE_DEVELOPERS,
  GUIDE_LECTURER,
  GUIDE_META,
  GUIDE_MODULES,
  GUIDE_PDF_FILENAME,
  collectGuideAllStrings,
} from './guideContent';
import { isValidPdfBuffer } from './guideDownload';

test('guide content has zero AI dash or hyphen artifacts', () => {
  const strings = collectGuideAllStrings();
  assert.ok(strings.length > 20, 'Expected full guide copy');
  for (const text of strings) {
    assert.equal(
      /[—–-]/.test(text),
      false,
      `Found prohibited dash/hyphen character in guide copy: "${text}"`
    );
  }
});

test('guide covers all 5 FairPay analysis tabs in order', () => {
  assert.deepEqual(
    GUIDE_MODULES.map((m) => m.tabName),
    ['Ringkasan', 'Normalitas', 'Homogenitas', 'Linearitas', 'Simulasi']
  );
});

test('guide includes complete developer team and lecturer profiles', () => {
  assert.equal(GUIDE_META.groupName, 'Kelompok Gemini Stats 5A');
  assert.deepEqual(
    GUIDE_DEVELOPERS.map((d) => ({ name: d.name, nim: d.nim, role: d.role })),
    [
      { name: 'Mohamad Firdiansyah', nim: '2402041', role: 'UI/UX Driven' },
      { name: 'Ikbal Miftahudin', nim: '2401426', role: 'QA & Dataset' },
      { name: 'Dwi Raysah Anandifa Kautsar', nim: '2401300', role: 'Product Manager' },
    ]
  );
  assert.equal(GUIDE_LECTURER.name, 'Dr. Muh. Asriadi AM, S.Pd., M.Pd.');
});

test('generated FairPay PDF handbook exists and is a valid PDF document', () => {
  const pdfPath = path.resolve(process.cwd(), 'public', GUIDE_PDF_FILENAME);
  assert.ok(fs.existsSync(pdfPath), `Expected PDF at ${pdfPath}`);
  const buf = fs.readFileSync(pdfPath);
  assert.ok(buf.length > 500_000, `Expected rich visual PDF size > 500KB, got ${buf.length} bytes`);
  assert.equal(isValidPdfBuffer(buf), true, 'File must start with %PDF- magic header');
});

test('isValidPdfBuffer accepts valid PDF headers and rejects HTML fallback payloads', () => {
  const validPdf = new TextEncoder().encode('%PDF-1.7\n%...');
  const htmlFallback = new TextEncoder().encode('<!doctype html><html></html>');
  assert.equal(isValidPdfBuffer(validPdf), true);
  assert.equal(isValidPdfBuffer(htmlFallback), false);
  assert.equal(isValidPdfBuffer(new Uint8Array([0x25, 0x50])), false);
});
