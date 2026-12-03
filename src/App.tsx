import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Heart,
  Menu,
  PenLine,
  Plus,
  Search,
  X,
} from 'lucide-react';
import {
  AUTHOR_PROFILE,
  INITIAL_FIELD_NOTES,
  INITIAL_POSTS,
} from './data/blogPosts';
import { BlogCategory, BlogComment, BlogPost, FieldNote } from './types/blog';
import { EditorialImage } from './components/EditorialImage';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { ComposePostModal } from './components/ComposePostModal';

type FilterOption = 'Todas' | BlogCategory | 'Guardados';

const FILTER_OPTIONS: FilterOption[] = [
  'Todas',
  'Diseño y Tecnología',
  'Arquitectura',
  'Fotografía',
  'Viajes',
  'Guardados',
];

const STORAGE_KEYS = {
  posts: 'mv_blog_custom_posts_v1',
  notes: 'mv_blog_field_notes_v1',
  bookmarks: 'mv_blog_bookmarks_v1',
  likes: 'mv_blog_likes_v1',
  likeCounts: 'mv_blog_like_counts_v1',
  comments: 'mv_blog_comments_v1',
  newsletter: 'mv_blog_newsletter_email_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [customPosts, setCustomPosts] = useState<BlogPost[]>(() =>
    readStorage<BlogPost[]>(STORAGE_KEYS.posts, []),
  );
  const [fieldNotes, setFieldNotes] = useState<FieldNote[]>(() =>
    readStorage<FieldNote[]>(STORAGE_KEYS.notes, INITIAL_FIELD_NOTES),
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, []),
  );
  const [likedIds, setLikedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.likes, []),
  );
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(() =>
    readStorage<Record<string, number>>(STORAGE_KEYS.likeCounts, {}),
  );
  const [commentsByPost, setCommentsByPost] = useState<Record<string, BlogComment[]>>(() =>
    readStorage<Record<string, BlogComment[]>>(STORAGE_KEYS.comments, {}),
  );
  const [subscribedEmail, setSubscribedEmail] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.newsletter, ''),
  );

  const [activeFilter, setActiveFilter] = useState<FilterOption>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quick note state
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNoteTopic, setNewNoteTopic] = useState('');
  const [newNoteText, setNewNoteText] = useState('');

  // Newsletter form state
  const [newsletterInput, setNewsletterInput] = useState('');
  const [newsletterError, setNewsletterError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(customPosts));
    } catch {
      // Ignore storage quota errors
    }
  }, [customPosts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(fieldNotes));
    } catch {
      // Ignore storage quota errors
    }
  }, [fieldNotes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.likes, JSON.stringify(likedIds));
      window.localStorage.setItem(STORAGE_KEYS.likeCounts, JSON.stringify(likeCounts));
    } catch {
      // Ignore storage quota errors
    }
  }, [likedIds, likeCounts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(commentsByPost));
    } catch {
      // Ignore storage quota errors
    }
  }, [commentsByPost]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(subscribedEmail));
    } catch {
      // Ignore storage quota errors
    }
  }, [subscribedEmail]);

  const allPosts = useMemo(() => {
    const merged = [...customPosts, ...INITIAL_POSTS];
    return merged.map((post) => ({
      ...post,
      likes: likeCounts[post.id] ?? post.likes,
    }));
  }, [customPosts, likeCounts]);

  const leadPost = useMemo(() => {
    return allPosts.find((p) => p.featured) ?? allPosts[0];
  }, [allPosts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPosts.filter((post) => {
      if (activeFilter === 'Guardados' && !bookmarkedIds.includes(post.id)) {
        return false;
      }
      if (
        activeFilter !== 'Todas' &&
        activeFilter !== 'Guardados' &&
        post.category !== activeFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.subtitle.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [allPosts, activeFilter, bookmarkedIds, searchQuery]);

  // Featured grid posts: exclude the hero lead post when viewing "Todas" with no search so the feed never duplicates the hero immediately below
  const visualFeaturePosts = useMemo(() => {
    const pool =
      activeFilter === 'Todas' && !searchQuery.trim()
        ? filteredPosts.filter((p) => p.id !== leadPost.id)
        : filteredPosts;
    return pool.filter((p) => Boolean(p.coverImage)).slice(0, 6);
  }, [filteredPosts, activeFilter, searchQuery, leadPost.id]);

  const activePostIndex = useMemo(() => {
    if (!activePostId) return -1;
    return allPosts.findIndex((p) => p.id === activePostId);
  }, [allPosts, activePostId]);

  const activePost = activePostIndex >= 0 ? allPosts[activePostIndex] : null;

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleLike = (id: string) => {
    const target = allPosts.find((p) => p.id === id);
    if (!target) return;
    const alreadyLiked = likedIds.includes(id);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setLikeCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? target.likes) + (alreadyLiked ? -1 : 1)),
    }));
  };

  const handleAddComment = (postId: string, author: string, text: string) => {
    const newComment: BlogComment = {
      id: `c-${Date.now()}`,
      author,
      text,
      createdAt: new Date().toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setCommentsByPost((prev) => ({
      ...prev,
      [postId]: [newComment, ...(prev[postId] ?? [])],
    }));
  };

  const handlePublishPost = (newPost: BlogPost) => {
    setCustomPosts((prev) => [newPost, ...prev]);
    setIsComposeOpen(false);
    setActiveFilter('Todas');
    setActivePostId(newPost.id);
  };

  const handleDeleteCustomPost = (id: string) => {
    setCustomPosts((prev) => prev.filter((p) => p.id !== id));
    setActivePostId(null);
  };

  const handleAddFieldNote = (e: FormEvent) => {
    e.preventDefault();
    const topic = newNoteTopic.trim() || 'Apunte';
    const text = newNoteText.trim();
    if (!text) return;
    const note: FieldNote = {
      id: `note-${Date.now()}`,
      date: new Date().toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      topic,
      text,
    };
    setFieldNotes((prev) => [note, ...prev]);
    setNewNoteTopic('');
    setNewNoteText('');
    setIsAddingNote(false);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const email = newsletterInput.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterError('Introduce un correo electrónico válido.');
      return;
    }
    setSubscribedEmail(email);
    setNewsletterInput('');
    setNewsletterError('');
  };

  const scrollToNewsletter = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById('boletin');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const nextIndexNumber = String(allPosts.length + 1).padStart(2, '0');

  return (
    <div id="inicio" className="min-h-screen bg-[#FAFAFA] text-[#141413]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-[#FAFAFA]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 md:h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#inicio"
            className="font-serif text-xl font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
          >
            Mateo Valdés
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
          >
            <a
              href="#ensayos"
              className="transition-colors hover:text-[#141413] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Ensayos
            </a>
            <a
              href="#archivo"
              className="transition-colors hover:text-[#141413] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Archivo
            </a>
            <a
              href="#notas"
              className="transition-colors hover:text-[#141413] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Notas
            </a>
            <a
              href="#sobre-mi"
              className="transition-colors hover:text-[#141413] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Sobre mí
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={scrollToNewsletter}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#141413] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
            >
              Suscribirse
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-200/60"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-neutral-200 bg-[#FAFAFA] px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-3 text-sm font-medium text-neutral-700">
              <a
                href="#ensayos"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#141413]"
              >
                Ensayos
              </a>
              <a
                href="#archivo"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#141413]"
              >
                Archivo
              </a>
              <a
                href="#notas"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#141413]"
              >
                Notas
              </a>
              <a
                href="#sobre-mi"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#141413]"
              >
                Sobre mí
              </a>
              <button
                type="button"
                onClick={scrollToNewsletter}
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#141413] px-4 py-2 text-xs font-medium text-white"
              >
                Suscribirse
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Split-Screen Editorial Lead Essay Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-10 pb-12 md:pt-14 md:pb-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                  <span className="font-medium text-[#1E40AF]">Ensayo destacado</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={leadPost.isoDate}>{leadPost.date}</time>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {leadPost.readTimeMinutes} min de lectura
                  </span>
                </div>

                <h1 className="mt-4 font-serif text-[2.25rem] font-semibold leading-[1.12] tracking-tight text-[#141413] sm:text-5xl lg:text-[3.25rem] [text-wrap:balance]">
                  {leadPost.title}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                  {leadPost.subtitle}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setActivePostId(leadPost.id)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#141413] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  <span>Leer ensayo completo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#archivo"
                  className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-neutral-700 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-[#141413] hover:decoration-[#141413] whitespace-nowrap shrink-0"
                >
                  Explorar archivo
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setActivePostId(leadPost.id)}
                className="group block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
                aria-label={`Abrir ensayo destacado: ${leadPost.title}`}
              >
                <EditorialImage
                  src={leadPost.coverImage}
                  alt={leadPost.title}
                  caption={leadPost.coverCaption}
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-[380px]"
                />
              </button>
            </div>
          </div>

          {/* Full-width 4-column editorial strip below the split */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-neutral-200 py-6 md:grid-cols-4 md:gap-8">
            <div>
              <p className="font-serif text-2xl font-semibold tabular-nums text-[#141413]">
                {allPosts.length}
              </p>
              <p className="mt-1 text-xs text-neutral-500">Ensayos publicados</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold tabular-nums text-[#141413]">
                2021–2026
              </p>
              <p className="mt-1 text-xs text-neutral-500">Cuaderno independiente</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#141413]">
                Quincenal
              </p>
              <p className="mt-1 text-xs text-neutral-500">Carta a lectores</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#141413]">
                Madrid · CDMX
              </p>
              <p className="mt-1 text-xs text-neutral-500">Notas entre ciudades</p>
            </div>
          </div>
        </section>

        {/* Section 1: Ensayos recientes + Filter Toolbar */}
        <section id="ensayos" className="mx-auto max-w-6xl px-6 py-10 md:py-14">
          <div className="flex flex-col gap-6 border-b border-neutral-200 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl">
                Ensayos recientes
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                Textos largos sobre diseño silencioso, espacio físico y fotografía.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-56 sm:flex-none">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar ensayo..."
                  aria-label="Buscar ensayos"
                  className="min-h-[40px] w-full rounded-md border border-neutral-300 bg-white py-2 pl-9 pr-3 text-xs text-[#141413] placeholder:text-neutral-400 focus:border-[#1E40AF] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setIsComposeOpen(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3.5 py-2 text-xs font-medium text-[#141413] transition-colors hover:border-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
              >
                <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Escribir entrada</span>
              </button>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="mt-6 flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filtrar ensayos por tema"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              const label =
                option === 'Guardados'
                  ? `Guardados (${bookmarkedIds.length})`
                  : option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1E40AF] ${
                    isActive
                      ? 'bg-[#141413] text-white'
                      : 'bg-neutral-200/60 text-neutral-700 hover:bg-neutral-200 hover:text-[#141413]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Visual Feature Cards Grid */}
          {visualFeaturePosts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {visualFeaturePosts.map((post) => {
                const isBookmarked = bookmarkedIds.includes(post.id);
                const isLiked = likedIds.includes(post.id);
                return (
                  <article key={post.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() => setActivePostId(post.id)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
                    >
                      <EditorialImage
                        src={post.coverImage}
                        alt={post.title}
                        aspectClass="aspect-[4/3]"
                      />
                    </button>

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                      <span className="font-medium text-[#1E40AF]">
                        {post.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={post.isoDate}>{post.date}</time>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{post.readTimeMinutes} min</span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#141413] [text-wrap:balance]">
                      <button
                        type="button"
                        onClick={() => setActivePostId(post.id)}
                        className="text-left transition-colors hover:text-[#1E40AF] focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
                      >
                        {post.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-600">
                      {post.subtitle}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-neutral-200 pt-3.5">
                      <button
                        type="button"
                        onClick={() => setActivePostId(post.id)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#141413] transition-colors hover:text-[#1E40AF]"
                      >
                        <span>Leer ensayo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleLike(post.id)}
                          aria-label={`Me gusta (${post.likes})`}
                          aria-pressed={isLiked}
                          className={`inline-flex h-9 items-center gap-1 rounded px-2 text-xs transition-colors ${
                            isLiked
                              ? 'text-[#1E40AF]'
                              : 'text-neutral-500 hover:text-[#141413]'
                          }`}
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${isLiked ? 'fill-[#1E40AF]' : ''}`}
                            aria-hidden="true"
                          />
                          <span className="tabular-nums">{post.likes}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleBookmark(post.id)}
                          aria-label={
                            isBookmarked ? 'Quitar de guardados' : 'Guardar ensayo'
                          }
                          aria-pressed={isBookmarked}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded transition-colors ${
                            isBookmarked
                              ? 'text-[#141413]'
                              : 'text-neutral-500 hover:text-[#141413]'
                          }`}
                        >
                          <Bookmark
                            className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 rounded-lg border border-neutral-200 bg-white p-8 text-center">
              <p className="font-serif text-lg text-[#141413]">
                {activeFilter === 'Guardados'
                  ? 'Todavía no has guardado ningún ensayo.'
                  : 'No hay ensayos ilustrados que coincidan con tu búsqueda.'}
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                Revisa la lista completa en el archivo inferior o limpia los filtros.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('Todas');
                  setSearchQuery('');
                }}
                className="mt-4 min-h-[40px] rounded-md border border-neutral-300 bg-white px-4 py-2 text-xs font-medium text-[#141413] hover:border-[#141413]"
              >
                Mostrar todos los ensayos
              </button>
            </div>
          )}
        </section>

        {/* Section 2: Tier 3 Archive List & Field Notes */}
        <section
          id="archivo"
          className="mx-auto max-w-6xl border-t border-neutral-200 px-6 py-12 md:py-16"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left 7 cols: Chronological Archive */}
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4 pb-4">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413]">
                  Archivo completo
                </h2>
                <span className="font-mono text-xs tabular-nums text-neutral-500">
                  {filteredPosts.length} entradas
                </span>
              </div>

              {filteredPosts.length > 0 ? (
                <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
                  {filteredPosts.map((post) => {
                    const isBookmarked = bookmarkedIds.includes(post.id);
                    return (
                      <li
                        key={post.id}
                        className="group flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                            <span className="font-mono tabular-nums text-neutral-400">
                              {post.indexNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{post.category}</span>
                            <span aria-hidden="true">·</span>
                            <time dateTime={post.isoDate}>{post.date}</time>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{post.readTimeMinutes} min</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActivePostId(post.id)}
                            className="mt-1 block text-left font-serif text-lg font-medium text-[#141413] transition-colors hover:text-[#1E40AF]"
                          >
                            {post.title}
                          </button>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleBookmark(post.id)}
                            aria-label={
                              isBookmarked ? 'Quitar de guardados' : 'Guardar ensayo'
                            }
                            aria-pressed={isBookmarked}
                            className={`inline-flex h-9 w-9 items-center justify-center rounded transition-colors ${
                              isBookmarked
                                ? 'text-[#141413]'
                                : 'text-neutral-400 hover:text-[#141413]'
                            }`}
                          >
                            <Bookmark
                              className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => setActivePostId(post.id)}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-200/70 hover:text-[#141413]"
                          >
                            <span>Leer</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="border-y border-neutral-200 py-8 text-sm text-neutral-500">
                  No se encontraron entradas con ese criterio.
                </p>
              )}
            </div>

            {/* Right 5 cols: Notas de cuaderno */}
            <div id="notas" className="lg:col-span-5">
              <div className="flex items-center justify-between gap-4 pb-4">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413]">
                  Notas de cuaderno
                </h2>
                <button
                  type="button"
                  onClick={() => setIsAddingNote((prev) => !prev)}
                  className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAddingNote ? 'Cerrar' : 'Nueva nota'}</span>
                </button>
              </div>

              {isAddingNote && (
                <form
                  onSubmit={handleAddFieldNote}
                  className="mb-6 space-y-3 rounded-lg border border-neutral-200 bg-white p-4"
                >
                  <div>
                    <label
                      htmlFor="note-topic"
                      className="block text-xs font-medium text-neutral-700"
                    >
                      Tema
                    </label>
                    <input
                      id="note-topic"
                      type="text"
                      value={newNoteTopic}
                      onChange={(e) => setNewNoteTopic(e.target.value)}
                      placeholder="Ej. Lectura, Música, Ciudad..."
                      className="mt-1 w-full rounded-md border border-neutral-300 bg-[#FAFAFA] px-3 py-2 text-xs text-[#141413] focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="note-text"
                      className="block text-xs font-medium text-neutral-700"
                    >
                      Apunte breve
                    </label>
                    <textarea
                      id="note-text"
                      rows={3}
                      value={newNoteText}
                      onChange={(e) => setNewNoteText(e.target.value)}
                      placeholder="Algo observado hoy..."
                      className="mt-1 w-full rounded-md border border-neutral-300 bg-[#FAFAFA] px-3 py-2 text-xs leading-relaxed text-[#141413] focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[36px] rounded-md bg-[#141413] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#1E40AF]"
                  >
                    Guardar nota
                  </button>
                </form>
              )}

              <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
                {fieldNotes.map((note) => (
                  <li key={note.id} className="py-4">
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span className="font-medium text-[#141413]">{note.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span>{note.date}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {note.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: Sobre mí (Author Biography) */}
        <section
          id="sobre-mi"
          className="mx-auto max-w-6xl border-t border-neutral-200 px-6 py-12 md:py-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <EditorialImage
                src={AUTHOR_PROFILE.portrait}
                alt={`Retrato de ${AUTHOR_PROFILE.name}`}
                aspectClass="aspect-square"
                className="rounded-lg"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#1E40AF]">Sobre el autor</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#141413]">
                {AUTHOR_PROFILE.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-700">
                {AUTHOR_PROFILE.bioShort}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {AUTHOR_PROFILE.bioExtended}
              </p>

              <dl className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
                {AUTHOR_PROFILE.currently.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-neutral-500">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-[#141413] sm:col-span-2">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Section 4: Carta Editorial (Newsletter) */}
        <section
          id="boletin"
          className="mx-auto max-w-6xl border-t border-neutral-200 px-6 py-12 md:py-16"
        >
          <div className="grid grid-cols-1 gap-8 rounded-xl border border-neutral-200 bg-white p-8 md:grid-cols-12 md:items-center md:p-10">
            <div className="md:col-span-7">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141413] sm:text-3xl [text-wrap:balance]">
                Carta editorial cada quince días
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-neutral-600">
                Recibe los nuevos ensayos directamente en tu correo junto con tres enlaces
                cuidados sobre arquitectura, lectura y diseño pausado. Sin rastreadores ni
                frecuencia invasiva.
              </p>
            </div>

            <div className="md:col-span-5">
              {subscribedEmail ? (
                <div className="rounded-lg border border-neutral-200 bg-[#FAFAFA] p-4">
                  <p className="text-sm font-medium text-[#141413]">
                    Suscripción confirmada
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                    Las próximas entregas llegarán a{' '}
                    <span className="font-medium text-[#141413]">
                      {subscribedEmail}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubscribedEmail('')}
                    className="mt-3 text-xs font-medium text-[#1E40AF] hover:underline underline-offset-4"
                  >
                    Cambiar dirección de correo
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Correo electrónico
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterInput}
                      onChange={(e) => setNewsletterInput(e.target.value)}
                      placeholder="tu@correo.com"
                      className="min-h-[44px] flex-1 rounded-md border border-neutral-300 bg-[#FAFAFA] px-3.5 py-2 text-sm text-[#141413] placeholder:text-neutral-400 focus:border-[#1E40AF] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] rounded-md bg-[#141413] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
                    >
                      Suscribirse
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="mt-2 text-xs font-medium text-red-700">
                      {newsletterError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-neutral-200 bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mateo Valdés. Cuaderno personal y ensayos.</p>
          <div className="flex items-center gap-6">
            <a href="#ensayos" className="hover:text-[#141413]">
              Ensayos
            </a>
            <a href="#archivo" className="hover:text-[#141413]">
              Archivo
            </a>
            <a href="#sobre-mi" className="hover:text-[#141413]">
              Sobre mí
            </a>
            <a href="#inicio" className="hover:text-[#141413]">
              Subir
            </a>
          </div>
        </div>
      </footer>

      {/* Distraction-Free Article Reader Modal */}
      {activePost && (
        <ArticleReaderModal
          post={activePost}
          isBookmarked={bookmarkedIds.includes(activePost.id)}
          isLiked={likedIds.includes(activePost.id)}
          comments={commentsByPost[activePost.id] ?? []}
          hasPrev={activePostIndex > 0}
          hasNext={activePostIndex < allPosts.length - 1}
          onClose={() => setActivePostId(null)}
          onToggleBookmark={toggleBookmark}
          onToggleLike={toggleLike}
          onAddComment={handleAddComment}
          onNavigate={(direction) => {
            const nextIdx =
              direction === 'prev' ? activePostIndex - 1 : activePostIndex + 1;
            const target = allPosts[nextIdx];
            if (target) setActivePostId(target.id);
          }}
          onDeleteCustomPost={handleDeleteCustomPost}
        />
      )}

      {/* Compose New Blog Post Modal */}
      {isComposeOpen && (
        <ComposePostModal
          nextIndexNumber={nextIndexNumber}
          onClose={() => setIsComposeOpen(false)}
          onPublish={handlePublishPost}
        />
      )}
    </div>
  );
}
