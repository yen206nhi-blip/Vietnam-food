import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import { DishItem } from '../data/vietnameseCuisine';
import { PlateIllustration } from './DishIllustration';

interface DishMediaProps {
  dish: DishItem;
  className?: string;
  aspectClass?: string;
}

export const DishMedia: React.FC<DishMediaProps> = ({
  dish,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [hasError, setHasError] = useState(false);

  if (dish.illustrationType && !dish.image) {
    return (
      <div className={`relative overflow-hidden bg-[#EFEAE0] ${aspectClass} ${className}`}>
        <PlateIllustration type={dish.illustrationType} />
      </div>
    );
  }

  if (!dish.image || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#EBE6DF] to-[#DFD7C8] flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
      >
        <Utensils className="w-7 h-7 text-stone-600 mb-3" strokeWidth={1.3} />
        <p className="font-serif text-lg font-semibold text-stone-800">{dish.nameZh}</p>
        <p className="text-xs text-stone-500 mt-1 tracking-wider">{dish.nameVi}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EBE6DF] ${aspectClass} ${className}`}>
      <img
        src={dish.image}
        alt={`${dish.nameZh}（${dish.nameVi}）`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        loading="lazy"
      />
    </div>
  );
};
