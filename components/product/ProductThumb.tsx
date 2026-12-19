'use client';

import { useState } from 'react';
import Image from 'next/image';
import { thumbnailUrl } from '@/lib/thumbnail';

interface ProductThumbProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}

/**
 * Grid/list product image: loads the small WebP thumbnail first, then falls back to the
 * original image, then to the placeholder if both fail to load.
 */
export function ProductThumb({ src, alt, sizes, className }: ProductThumbProps) {
  const thumb = thumbnailUrl(src);
  const [stage, setStage] = useState<'thumb' | 'original' | 'placeholder'>('thumb');
  const current =
    stage === 'thumb' ? thumb : stage === 'original' ? src : '/placeholder-product.png';

  return (
    <Image
      src={current}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={() =>
        setStage((s) => (s === 'thumb' && thumb !== src ? 'original' : 'placeholder'))
      }
    />
  );
}
