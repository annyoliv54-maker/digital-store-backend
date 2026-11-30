
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { money, productImage, currentPrice } from '../services/api';

export default function ProductCard({ product, index = 0 }) {
  const [image, setImage] = useState(productImage(product));
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const current = Number(currentPrice(product));
  const old = Number(product.price_with_discount) > 0 &&
    Number(product.price_with_discount) < Number(product.price);

  return (
    <article className="product-card">
      <Link className="product-image" to={`/product/${product.slug}`}>
        {!fallbackFailed ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            onError={() => {
              if (image !== 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80') {
                setImage('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80');
              } else {
                setFallbackFailed(true);
              }
            }}
          />
        ) : (
          <div className="image-fallback">Imagem indisponível</div>
        )}
        <span className="image-label">{index % 2 === 0 ? 'BEST SELLER' : 'NOVO'}</span>
        <span className="quick-arrow"><ArrowUpRight size={18} /></span>
      </Link>

      <div className="product-info">
        <Link to={`/product/${product.slug}`} className="product-name">
          {product.name}
        </Link>
        <div className="product-price">
          {old && <span className="old-price">{money(product.price)}</span>}
          <strong>{money(current)}</strong>
        </div>
      </div>
    </article>
  );
}
