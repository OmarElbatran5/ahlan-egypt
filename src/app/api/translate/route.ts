import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_LANGS = new Set(['en', 'es', 'fr', 'it', 'de', 'pt', 'ru', 'zh', 'tr', 'ar']);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = typeof body?.text === 'string' ? body.text.trim() : '';
    const targetLang = typeof body?.targetLang === 'string' ? body.targetLang.toLowerCase() : 'en';

    if (!text) {
      return NextResponse.json({ translatedText: '' });
    }
    if (!ALLOWED_LANGS.has(targetLang)) {
      return NextResponse.json({ error: 'Unsupported language' }, { status: 400 });
    }

    // Free zero-config fallback (auto-detect source -> targetLang)
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text.slice(0, 500)
    )}&langpair=autodetect|${encodeURIComponent(targetLang)}`;

    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      return NextResponse.json({ translatedText: text }, { status: 200 });
    }

    const data = await res.json();
    const translatedText =
      typeof data?.responseData?.translatedText === 'string' &&
      data.responseData.translatedText.trim()
        ? data.responseData.translatedText.trim()
        : text;

    return NextResponse.json({ translatedText });
  } catch {
    return NextResponse.json({ translatedText: '' }, { status: 200 });
  }
}