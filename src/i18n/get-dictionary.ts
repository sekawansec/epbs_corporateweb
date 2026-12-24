import id from './dictionaries/id.json';
import en from './dictionaries/en.json';
import zh from './dictionaries/zh-cn.json';
import { isLocale } from './config';
import { notFound } from 'next/navigation';
import type { Locale } from '@/types/locale';
export type Dictionary = typeof en;
const dictionaries: Record<Locale, Dictionary> = { id, en, 'zh-cn': zh };
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
export async function resolveLocale(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
