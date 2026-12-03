import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="m-0">
      <div
        className={`relative overflow-hidden bg-[#EBEBE8] border border-neutral-200 ${aspectClass} ${className}`}
      >
        {src && !hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2F2EF] to-[#E4E4DF] p-6 text-center text-neutral-500">
            <BookOpen className="mb-2 h-6 w-6 stroke-[1.5] text-neutral-400" aria-hidden="true" />
            <span className="max-w-xs font-serif text-sm italic text-neutral-600">
              {alt}
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 font-serif text-xs italic text-neutral-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
