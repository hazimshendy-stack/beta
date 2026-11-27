import type { LocaleId } from '../types/locale';
import type { DictionaryMap, UiDictionary } from './types';
import { arDictionary } from './dictionaries/ar';
import {
  arEgDictionary,
  arIqDictionary,
  arLbDictionary,
  arMaDictionary,
  arSaDictionary,
  arSdDictionary,
} from './dictionaries/arDialects';
import { enDictionary } from './dictionaries/en';
import { esDictionary, frDictionary, trDictionary } from './dictionaries/fr_es_tr';
import { idDictionary, msDictionary, urDictionary } from './dictionaries/ur_id_ms';

export const DICTIONARIES: DictionaryMap = {
  ar: arDictionary,
  'ar-EG': arEgDictionary,
  'ar-LB': arLbDictionary,
  'ar-SA': arSaDictionary,
  'ar-IQ': arIqDictionary,
  'ar-MA': arMaDictionary,
  'ar-SD': arSdDictionary,
  en: enDictionary,
  fr: frDictionary,
  es: esDictionary,
  tr: trDictionary,
  ur: urDictionary,
  id: idDictionary,
  ms: msDictionary,
};

export function getDictionary(locale: LocaleId): UiDictionary {
  return DICTIONARIES[locale];
}
