import { Link } from 'react-router-dom';

// Карточка товара (меню и рекомендации). Фото квадратное, название и цена снизу.
export default function ProductCard({ product }) {
  const price = product.price?.Small;
  return (
    <Link to={`/product/${product.id}`} className="product-card group flex flex-col gap-3">
      <div className="relative aspect-square w-full bg-[#1d4e1a] rounded-3xl overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {product.isNew && (
          <span className="absolute left-4 top-4 px-2 pt-0.5 pb-1 bg-[#ffecb8] rounded-full outline outline-1 outline-offset-[-1px] outline-[#1d4e1a]/10 text-[#1d4e1a] text-sm font-['Cabin_Condensed'] leading-none tracking-wide">
            New
          </span>
        )}
      </div>
      <div className="w-full px-2 flex justify-between items-center gap-4">
        <span className="product-name text-[#1d4e1a] text-xl font-['Calistoga'] leading-normal tracking-tight">
          {product.name}
        </span>
        <span className="text-[#1d4e1a]/70 text-xl font-['Calistoga'] leading-normal tracking-tight">
          ${price?.toFixed(2)}
        </span>
      </div>
    </Link>
  );
}
