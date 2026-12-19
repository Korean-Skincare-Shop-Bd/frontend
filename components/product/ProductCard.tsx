'use client';

import { useState } from 'react';
import Image from 'next/image';
import { thumbnailUrl } from '@/lib/thumbnail';
import { cloudfrontLoader } from '@/lib/cloudfront-loader';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/lib/api/products';
import { ProductBadges } from './ProductBadges';
import { ProductPrice } from './ProductPrice';
import { ProductQuickActions } from './ProductQuickActions';

interface ProductCardProps {
  product: Product;
  mainImage: string;
  isNew: boolean;
  onSale: boolean;
  hovered: boolean;
  price: number;
  originalPrice: number | null;
  onAddToCart: (e: React.MouseEvent) => void;
  addingToCart: boolean;
  onQuickView: () => void;
  /** Above-the-fold card: load its image eagerly with high fetch priority (LCP). */
  priority?: boolean;
}

export function ProductCard({ 
  product, 
  mainImage, 
  isNew, 
  onSale, 
  hovered,
  price,
  originalPrice,
  onAddToCart,
  addingToCart,
  onQuickView,
  priority = false,
}: ProductCardProps) {
  // Grid cards render at <=400px, so use the small WebP thumbnail. If it doesn't exist
  // yet (older image not backfilled), fall back to the original, then to the placeholder.
  const [imgStage, setImgStage] = useState<'thumb' | 'original' | 'placeholder'>('thumb');
  const imgSrc =
    imgStage === 'thumb'
      ? thumbnailUrl(mainImage)
      : imgStage === 'original'
        ? mainImage
        : '/placeholder-product.png';

  return (
    <Card className="shadow-lg hover:shadow-xl border-0 overflow-hidden group-hover:scale-105 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden">
        <Link href={`/products/${product.slug || product.id}`} prefetch={false}>
          <Image
            src={imgSrc}
            alt={product.name}
            fill
            priority={priority}
            loader={cloudfrontLoader}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-110 transition-transform duration-300 cursor-pointer"
            onError={() =>
              setImgStage((s) =>
                s === 'thumb' && imgSrc !== mainImage ? 'original' : 'placeholder'
              )
            }
          />
        </Link>
        <ProductBadges 
          product={product} 
          isNew={isNew} 
          onSale={onSale} 
          originalPrice={originalPrice} 
          price={price} 
        />
        <ProductQuickActions 
          product={product}
          hovered={hovered}
          onAddToCart={onAddToCart}
          addingToCart={addingToCart}
          onQuickView={onQuickView}
        />
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <p className="text-muted-foreground text-sm">{product.brand?.name}</p>
          <h3 className="font-semibold line-clamp-2">
            <Link href={`/products/${product.slug || product.id}`} prefetch={false} className="hover:text-primary transition-colors">
              {product.name}
            </Link>
          </h3>
          {/* Category */}
          <p className="text-muted-foreground text-xs">
            {product.category?.name}
          </p>
          <ProductPrice price={price} originalPrice={originalPrice} />
          {/* Stock Status */}
          {product.variations.length > 0 && (
            <div className="text-xs">
              {product.variations[0].stockQuantity > 0
                ? <span className="text-green-600">In Stock</span>
                : <span className="text-red-600">Out of Stock</span>}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}