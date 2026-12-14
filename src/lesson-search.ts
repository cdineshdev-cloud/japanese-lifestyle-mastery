type Multilingual = { en: string; ta: string; tanglish: string };
type SearchableLesson = {
  category: string; jpName: string; kanji: string; pronunciation: string;
  title: Multilingual; summary: Multilingual; englishExplanation: string;
};

// Fold Latin-vowel macrons in romanized terms, not marks from Tamil or Japanese.
export function lessonSearchKey(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/([aeiou])\u0304/g,'$1')
    .normalize('NFC').trim().replace(/\s+/g,' ');
}

export function searchLessons<T extends SearchableLesson>(lessons: readonly T[], category: string, query: string): T[] {
  const key = lessonSearchKey(query);
  return lessons.filter(lesson => {
    if (category !== 'all' && category !== lesson.category) return false;
    if (!key) return true;
    const text = [lesson.jpName, lesson.kanji, lesson.pronunciation,
      ...Object.values(lesson.title), ...Object.values(lesson.summary), lesson.englishExplanation];
    return text.some(value => lessonSearchKey(value).includes(key));
  });
}
