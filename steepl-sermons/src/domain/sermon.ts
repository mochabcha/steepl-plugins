export interface ScriptureRef {
  book: string;
  chapterStart: number;
  verseStart: number;
  chapterEnd?: number;
  verseEnd?: number;
}

export interface Sermon {
  id: string;
  slug: string;
  title: string;
  date: string; // ISO
  preacherId: string; // Member['id']
  ministryId?: string; // Ministry['id']
  series?: string;
  videoUrl?: string;
  audioUrl?: string;
  scripture?: ScriptureRef;
  summary?: string;
  notesSlug?: string;
  attachedBlogSlugs?: string[];
  createdAt: string;
  updatedAt: string;
}

