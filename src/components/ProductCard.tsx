import React from 'react';
import { Product } from '../types';
import { Star, Video, FileText, Package, Radio, ArrowUpRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  // Select icon based on category type
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'video':
        return <Video className="w-3.5 h-3.5" />;
      case 'digital':
        return <FileText className="w-3.5 h-3.5" />;
      case 'asset':
        return <Package className="w-3.5 h-3.5" />;
      case 'live':
        return <Radio className="w-3.5 h-3.5 text-red-500 animate-pulse" />;
      default:
        return <Package className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div
      onClick={() => onClick(product)}
      className="bg-[#fff8f4] border border-[#eae1da] hover:border-[#dbc1b9] rounded-2xl p-4 space-y-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group"
    >
      {/* Product Image Stage */}
      <div className="relative h-48 rounded-xl overflow-hidden bg-[#f5ece5]">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Floating tags */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className="inline-flex items-center space-x-1 bg-[#fff8f4]/95 text-[#1f1b17] px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase shadow-sm">
            {getCategoryIcon(product.category)}
            <span>{product.categoryLabel}</span>
          </span>
        </div>

        {product.tagLabel && (
          <div className="absolute bottom-3 right-3">
            <span className="bg-[#99462a] text-[#fff8f4] px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-widest uppercase">
              {product.tagLabel}
            </span>
          </div>
        )}
      </div>

      {/* Meta section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[#88726c]">
          <span>By {product.creatorName}</span>
          <div className="flex items-center space-x-1">
            <Star className="w-3.5 h-3.5 fill-[#99462a] text-[#99462a]" />
            <span className="font-semibold text-[#1f1b17]">{product.rating}</span>
            <span className="text-[10px] text-[#88726c]/80">({product.reviewsCount})</span>
          </div>
        </div>

        <h3 className="font-serif-display text-base font-bold text-[#1f1b17] group-hover:text-[#99462a] transition-colors duration-300 line-clamp-1">
          {product.title}
        </h3>

        <p className="text-xs text-[#55433d]/95 line-clamp-2 min-h-[32px]">
          {product.description}
        </p>

        {/* Pricing & Checkout summary trigger */}
        <div className="flex items-center justify-between pt-3 border-t border-[#f5ece5]">
          <div>
            <span className="block text-[9px] uppercase tracking-wider text-[#88726c]">Original Price</span>
            <span className="font-serif-display text-lg font-bold text-[#99462a]">
              ${product.price.toFixed(2)}
            </span>
          </div>
          
          <span className="flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-[#496455] group-hover:text-[#99462a] transition-all">
            <span>Learn More</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </div>
  );
};
