export type BlogCategory =
  | 'Diseño y Tecnología'
  | 'Arquitectura'
  | 'Fotografía'
  | 'Viajes';

export interface BlogComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  indexNumber: string;
  title: string;
  subtitle: string;
  category: BlogCategory;
  date: string;
  isoDate: string;
  readTimeMinutes: number;
  featured?: boolean;
  coverImage?: string;
  coverCaption?: string;
  pullQuote?: string;
  paragraphs: string[];
  footnote?: string;
  likes: number;
  isCustom?: boolean;
}

export interface FieldNote {
  id: string;
  date: string;
  topic: string;
  text: string;
}
