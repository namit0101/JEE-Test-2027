// Video lessons: links to NCERT's official YouTube channel, opened in a new tab.
// Nothing is copied or hosted here. A link searches that channel for the chapter.
const CHANNEL = 'https://www.youtube.com/channel/UCT0s92hGjqLX6p7qY9BBrSA';

// Chapters where the plain chapter name finds nothing useful (checked on 2026-12-29).
// null = no NCERT lesson was found.
const SEARCH = {
  'chemistry-12-1': 'solutions chemistry class XII',
  'chemistry-12-2': 'electrochemistry',
  'chemistry-12-7': 'alcohols',
  'chemistry-12-8': null,
  'chemistry-12-9': null,
};

export function videoLink(subject, classLevel, chapter) {
  const key = `${subject}-${classLevel}-${chapter.no}`;
  const words = Object.hasOwn(SEARCH, key) ? SEARCH[key]
    : `class ${classLevel} ${subject} ${chapter.name.replace(/[^\p{L}\p{N}\s-]/gu, '')}`;
  return words && `${CHANNEL}/search?query=${encodeURIComponent(words)}`;
}
