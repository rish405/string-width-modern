const segmenter = typeof Intl !== 'undefined' && (Intl as any).Segmenter ? new (Intl as any).Segmenter(undefined, { granularity: 'grapheme' }) : null;

function graphemes(input: string): string[] {
  const s = input.normalize('NFC');
  if (segmenter) return Array.from(segmenter.segment(s), (x: any) => x.segment);
  return Array.from(s);
}

function isControl(g: string): boolean {
  for (const ch of g) {
    const cp = ch.codePointAt(0)!;
    if (cp <= 0x1f || cp === 0x7f || cp === 0x2028 || cp === 0x2029) return true;
    if (ch === '\n' || ch === '\r' || ch === '\t') return true;
  }
  return false;
}

function isMarksOnly(g: string): boolean {
  return /^\p{M}+$/u.test(g);
}

function isRegionalIndicator(cp: number): boolean {
  return cp >= 0x1f1e6 && cp <= 0x1f1ff;
}

function hasZWJ(g: string): boolean {
  return g.indexOf('\u200d') !== -1;
}

function hasEmojiPresentation(g: string): boolean {
  for (const ch of g) {
    const cp = ch.codePointAt(0)!;
    if (cp === 0xfe0f) return true;
  }
  return false;
}

function isEmojiLike(g: string): boolean {
  let countRI = 0;
  for (const ch of g) {
    const cp = ch.codePointAt(0)!;
    if (isRegionalIndicator(cp)) countRI++;
    if ((cp >= 0x1f300 && cp <= 0x1faff) || (cp >= 0x1f900 && cp <= 0x1f9ff)) return true;
    if (cp >= 0x1f600 && cp <= 0x1f64f) return true;
    if (cp >= 0x1f680 && cp <= 0x1f6ff) return true;
    if (cp >= 0x1f700 && cp <= 0x1f77f) return true;
    if (cp >= 0x1fa70 && cp <= 0x1faff) return true;
    if (cp >= 0x1f3fb && cp <= 0x1f3ff) return true;
  }
  if (countRI >= 2) return true;
  if (hasZWJ(g)) return true;
  if (hasEmojiPresentation(g)) return true;
  return false;
}

function isEastAsianWide(g: string): boolean {
  if (/[\uFF01-\uFF60\uFFE0-\uFFE6]/u.test(g)) return true;
  if (/\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}|\p{Script=Hangul}/u.test(g)) return true;
  return false;
}

export function stringWidth(input: string): number {
  let w = 0;
  for (const g of graphemes(input)) {
    if (!g) continue;
    if (isControl(g)) continue;
    if (isMarksOnly(g)) continue;
    if (isEmojiLike(g)) { w += 2; continue; }
    if (isEastAsianWide(g)) { w += 2; continue; }
    w += 1;
  }
  return w;
}

export default stringWidth;
