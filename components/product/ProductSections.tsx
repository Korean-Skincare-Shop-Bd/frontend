import { Product } from '@/lib/api/products';
import { ProductCard } from './ProductCard';

interface ProductsSectionProps {
  products: Product[];
  hoveredProduct: string | null;
  setHoveredProduct: (id: string | null) => void;
  handleAddToCart: (product: Product, variationId?: string) => Promise<void>;
  addingToCart: string | null;
  handleQuickView: (product: Product) => void;
  getProductPrice: (product: Product) => { price: number; originalPrice: number | null };
  getMainImage: (product: Product) => string;
  isNewProduct: (createdAt: string) => boolean;
  isOnSale: (product: Product) => boolean;
}

export function ProductsSection({
  products,
  hoveredProduct,
  setHoveredProduct,
  handleAddToCart,
  addingToCart,
  handleQuickView,
  getProductPrice,
  getMainImage,
  isNewProduct,
  isOnSale,
}: ProductsSectionProps) {
  return (
    <div className="gap-4 sm:gap-6 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product, index) => {
        const { price, originalPrice } = getProductPrice(product);
        const mainImageUrl = getMainImage(product);
        const isNew = isNewProduct(product.createdAt);
        const onSale = isOnSale(product);

        return (
          // No per-card entrance animation: a delay of `index * 0.1` meant the 48th card waited
          // ~5s (and later pages 5-10s) before becoming visible, even with data and images ready.
          <div
            key={product.id}
            onMouseEnter={() => setHoveredProduct(product.id)}
            onMouseLeave={() => setHoveredProduct(null)}
            className="group"
          >
            <ProductCard
              product={product}
              mainImage={mainImageUrl}
              isNew={isNew}
              onSale={onSale}
              hovered={hoveredProduct === product.id}
              onAddToCart={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // Pass the first variation's ID since we're adding from the card view
                const firstVariationId = product.variations?.[0]?.id;
                console.log('ProductSections: Adding to cart for product:', product.id, 'with variation:', firstVariationId);
                handleAddToCart(product, firstVariationId);
              }}
              addingToCart={addingToCart === product.id}
              onQuickView={() => handleQuickView(product)}
              price={price}
              originalPrice={originalPrice}
              priority={index < 4}
            />
          </div>
        );
      })}
    </div>
  );
}