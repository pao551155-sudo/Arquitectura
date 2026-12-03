import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BlogCategory, BlogPost } from '../types/blog';

interface ComposePostModalProps {
  nextIndexNumber: string;
  onClose: () => void;
  onPublish: (post: BlogPost) => void;
}

const CATEGORIES: BlogCategory[] = [
  'Diseño y Tecnología',
  'Arquitectura',
  'Fotografía',
  'Viajes',
];

const COVER_OPTIONS = [
  { label: 'Sin fotografía (edición tipográfica)', value: '' },
  {
    label: 'Escritorio de estudio',
    value: '/src/assets/images/hero_editorial_desk_1796333619879.jpg',
  },
  {
    label: 'Pabellón de hormigón y luz',
    value: '/src/assets/images/essay_concrete_light_1796333620095.jpg',
  },
  {
    label: 'Cámara analógica y cuaderno',
    value: '/src/assets/images/essay_analog_craft_1796333621006.jpg',
  },
  {
    label: 'Tren frente al Atlántico',
    value: '/src/assets/images/essay_coastal_rail_1796333621417.jpg',
  },
];

export function ComposePostModal({
  nextIndexNumber,
  onClose,
  onPublish,
}: ComposePostModalProps) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<BlogCategory>('Diseño y Tecnología');
  const [pullQuote, setPullQuote] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanSubtitle = subtitle.trim();
    const paragraphs = body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (!cleanTitle || !cleanSubtitle || paragraphs.length === 0) {
      setError('Completa al menos el título, el subtítulo y un párrafo de texto.');
      return;
    }

    const wordCount = paragraphs.join(' ').split(/\s+/).length;
    const readTimeMinutes = Math.max(1, Math.ceil(wordCount / 180));
    const now = new Date();
    const formattedDate = now.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newPost: BlogPost = {
      id: `custom-${Date.now()}`,
      slug: cleanTitle
        .toLowerCase()
        .replace(/[^a-z0-9áéíóúñ]+/g, '-')
        .replace(/(^-|-$)/g, ''),
      indexNumber: nextIndexNumber,
      title: cleanTitle,
      subtitle: cleanSubtitle,
      category,
      date: formattedDate,
      isoDate: now.toISOString().split('T')[0],
      readTimeMinutes,
      coverImage: coverImage || undefined,
      coverCaption: coverImage
        ? `Fig. ${nextIndexNumber} — Imagen de archivo seleccionada para la edición.`
        : undefined,
      pullQuote: pullQuote.trim() || undefined,
      paragraphs,
      likes: 1,
      isCustom: true,
    };

    onPublish(newPost);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compose-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-8 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
          <div>
            <p className="text-xs text-neutral-500">
              Cuaderno personal · Entrada N.º {nextIndexNumber}
            </p>
            <h2
              id="compose-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#141413]"
            >
              Escribir nueva entrada
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-200/70 hover:text-[#141413]"
            aria-label="Cerrar editor"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="post-title"
              className="block text-xs font-medium text-neutral-700"
            >
              Título del ensayo
            </label>
            <input
              id="post-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Sobre el valor de las librerías pequeñas"
              className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#1E40AF] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="post-category"
                className="block text-xs font-medium text-neutral-700"
              >
                Categoría
              </label>
              <select
                id="post-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as BlogCategory)}
                className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#1E40AF] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="post-cover"
                className="block text-xs font-medium text-neutral-700"
              >
                Fotografía de cabecera
              </label>
              <select
                id="post-cover"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#1E40AF] focus:outline-none"
              >
                {COVER_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="post-subtitle"
              className="block text-xs font-medium text-neutral-700"
            >
              Subtítulo o entrada breve
            </label>
            <input
              id="post-subtitle"
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Una frase que resuma la tesis principal del texto."
              className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#1E40AF] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="post-quote"
              className="block text-xs font-medium text-neutral-700"
            >
              Cita destacada (opcional)
            </label>
            <input
              id="post-quote"
              type="text"
              value={pullQuote}
              onChange={(e) => setPullQuote(e.target.value)}
              placeholder="Frase breve para destacar entre párrafos."
              className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#1E40AF] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="post-body"
              className="block text-xs font-medium text-neutral-700"
            >
              Texto completo (separa párrafos con una línea en blanco)
            </label>
            <textarea
              id="post-body"
              rows={7}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Escribe aquí tu ensayo..."
              className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#141413] focus:border-[#1E40AF] focus:outline-none"
            />
          </div>

          {error && <p className="text-xs font-medium text-red-700">{error}</p>}

          <div className="flex items-center justify-end gap-3 border-t border-neutral-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-md border border-neutral-300 bg-white px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-[#141413]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-md bg-[#141413] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF]"
            >
              Publicar entrada
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
