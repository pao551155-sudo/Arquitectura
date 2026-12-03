import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Heart,
  Trash2,
  X,
} from 'lucide-react';
import { BlogComment, BlogPost } from '../types/blog';
import { EditorialImage } from './EditorialImage';

interface ArticleReaderModalProps {
  post: BlogPost;
  isBookmarked: boolean;
  isLiked: boolean;
  comments: BlogComment[];
  hasPrev: boolean;
  hasNext: boolean;
  onClose: () => void;
  onToggleBookmark: (id: string) => void;
  onToggleLike: (id: string) => void;
  onAddComment: (postId: string, author: string, text: string) => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onDeleteCustomPost?: (id: string) => void;
}

type FontSizeOption = 'sm' | 'md' | 'lg';

export function ArticleReaderModal({
  post,
  isBookmarked,
  isLiked,
  comments,
  hasPrev,
  hasNext,
  onClose,
  onToggleBookmark,
  onToggleLike,
  onAddComment,
  onNavigate,
  onDeleteCustomPost,
}: ArticleReaderModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [fontSize, setFontSize] = useState<FontSizeOption>('md');
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
      setScrollProgress(0);
    }
    setConfirmDelete(false);
  }, [post.id]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      return;
    }
    setScrollProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedAuthor = commentAuthor.trim();
    const trimmedText = commentText.trim();
    if (!trimmedAuthor || !trimmedText) {
      setCommentError('Por favor, escribe tu nombre y un comentario.');
      return;
    }
    onAddComment(post.id, trimmedAuthor, trimmedText);
    setCommentAuthor('');
    setCommentText('');
    setCommentError('');
  };

  const proseSizeClass =
    fontSize === 'sm'
      ? 'text-[15px] leading-[1.75]'
      : fontSize === 'lg'
        ? 'text-[18px] leading-[1.82]'
        : 'text-[16px] leading-[1.78]';

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#FAFAFA] text-[#141413]"
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
    >
      {/* Reading progress hairline */}
      <div className="h-[2px] w-full bg-neutral-200">
        <div
          className="h-full bg-[#1E40AF] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Reader top utility bar */}
      <header className="border-b border-neutral-200 bg-[#FAFAFA]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-neutral-700 transition-colors hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver al blog</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className="hidden sm:flex items-center rounded-md border border-neutral-200 bg-white p-0.5"
              role="group"
              aria-label="Tamaño de lectura"
            >
              {(['sm', 'md', 'lg'] as FontSizeOption[]).map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFontSize(opt)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                    fontSize === opt
                      ? 'bg-[#141413] text-white'
                      : 'text-neutral-600 hover:text-[#141413]'
                  }`}
                  aria-label={`Tamaño de texto ${opt === 'sm' ? 'compacto' : opt === 'md' ? 'estándar' : 'amplio'}`}
                >
                  {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onToggleLike(post.id)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1E40AF] ${
                isLiked
                  ? 'border-[#1E40AF] bg-[#1E40AF]/10 text-[#1E40AF]'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300'
              }`}
              aria-pressed={isLiked}
            >
              <Heart
                className={`h-3.5 w-3.5 ${isLiked ? 'fill-[#1E40AF]' : ''}`}
                aria-hidden="true"
              />
              <span className="tabular-nums">{post.likes}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(post.id)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1E40AF] ${
                isBookmarked
                  ? 'border-[#141413] bg-[#141413] text-white'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300'
              }`}
              aria-pressed={isBookmarked}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">
                {isBookmarked ? 'Guardado' : 'Guardar'}
              </span>
            </button>

            {post.isCustom && onDeleteCustomPost && (
              <>
                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:border-red-300 hover:text-red-700 whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Eliminar</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onDeleteCustomPost(post.id)}
                      className="min-h-[40px] rounded-md bg-red-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-800 whitespace-nowrap"
                    >
                      Confirmar
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="min-h-[40px] rounded-md border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-600 hover:text-[#141413] whitespace-nowrap"
                    >
                      Cancelar
                    </button>
                  </div>
                )}
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-200/60 hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
              aria-label="Cerrar lectura"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Scrollable reading canvas */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-6 py-12 md:py-16"
      >
        <article className="mx-auto max-w-[680px]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <span className="font-mono tabular-nums text-neutral-400">
              N.º {post.indexNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#1E40AF]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.isoDate}>{post.date}</time>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{post.readTimeMinutes} min de lectura</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#141413] sm:text-4xl md:text-[2.75rem] [text-wrap:balance]">
            {post.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-neutral-600">
            {post.subtitle}
          </p>

          <div className="my-8 border-b border-neutral-200" />

          {post.coverImage && (
            <div className="mb-10">
              <EditorialImage
                src={post.coverImage}
                alt={post.title}
                caption={post.coverCaption}
                aspectClass="aspect-[4/3]"
              />
            </div>
          )}

          <div className={`space-y-6 text-[#242422] ${proseSizeClass}`}>
            {post.paragraphs.map((paragraph, idx) => {
              const showPullQuoteAfter = idx === 1 && post.pullQuote;
              return (
                <div key={idx} className="space-y-6">
                  <p
                    className={
                      idx === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-[0.85] first-letter:text-[#141413]'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                  {showPullQuoteAfter && (
                    <blockquote className="my-9 border-y border-neutral-200 py-6 text-center font-serif text-xl italic leading-relaxed text-[#141413] sm:text-2xl">
                      “{post.pullQuote}”
                    </blockquote>
                  )}
                </div>
              );
            })}
          </div>

          {post.footnote && (
            <aside className="mt-10 border-t border-neutral-200 pt-5 text-xs leading-relaxed text-neutral-500">
              {post.footnote}
            </aside>
          )}

          {/* Previous / Next navigation */}
          <nav
            aria-label="Navegación entre ensayos"
            className="mt-12 grid grid-cols-1 gap-4 border-y border-neutral-200 py-6 sm:grid-cols-2"
          >
            <div>
              {hasPrev && (
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-left text-sm font-medium text-neutral-700 transition-colors hover:text-[#1E40AF]"
                >
                  <ArrowLeft
                    className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>Ensayo anterior</span>
                </button>
              )}
            </div>
            <div className="sm:text-right">
              {hasNext && (
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-right text-sm font-medium text-neutral-700 transition-colors hover:text-[#1E40AF]"
                >
                  <span>Siguiente ensayo</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </nav>

          {/* Comments / Notas de lectores */}
          <section className="mt-12" aria-labelledby="comments-heading">
            <h2
              id="comments-heading"
              className="font-serif text-xl font-semibold text-[#141413]"
            >
              Notas de lectura ({comments.length})
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Si este texto te dejó alguna idea o referencia, puedes compartirla aquí abajo.
            </p>

            <form onSubmit={handleCommentSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="comment-author"
                    className="block text-xs font-medium text-neutral-700"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="comment-author"
                    type="text"
                    value={commentAuthor}
                    onChange={(e) => setCommentAuthor(e.target.value)}
                    placeholder="Ej. Clara Mendoza"
                    className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-neutral-400 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="comment-body"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Comentario
                </label>
                <textarea
                  id="comment-body"
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Escribe una reflexión breve..."
                  className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-neutral-400 focus:border-[#1E40AF] focus:outline-none"
                />
              </div>
              {commentError && (
                <p className="text-xs font-medium text-red-700">{commentError}</p>
              )}
              <button
                type="submit"
                className="min-h-[40px] rounded-md bg-[#141413] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF]"
              >
                Publicar nota
              </button>
            </form>

            {comments.length > 0 ? (
              <ul className="mt-8 divide-y divide-neutral-200 border-t border-neutral-200">
                {comments.map((c) => (
                  <li key={c.id} className="py-5">
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span className="font-semibold text-[#141413]">{c.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{c.createdAt}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                      {c.text}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-sm italic text-neutral-500">
                Aún no hay comentarios en este ensayo.
              </p>
            )}
          </section>
        </article>
      </div>
    </div>
  );
}
